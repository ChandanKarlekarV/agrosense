import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { 
  FarmerProfile, 
  SoilTelemetry, 
  WeatherData, 
  IrrigationSchedule, 
  FertilizerCalculation, 
  AnomalyAlert, 
  CropReference,
  SensorDevice
} from '../types/database';
import { getCropById } from '../data/indianCrops';
import { findLocationByName } from '../data/indianLocations';
import { fetchWeatherData } from '../services/weatherService';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { useLanguage } from '../i18n/LanguageContext';

interface FarmContextType {
  profile: FarmerProfile;
  updateProfile: (updates: Partial<FarmerProfile>) => Promise<void>;
  activeCrop: CropReference;
  telemetry: SoilTelemetry;
  setTelemetry: React.Dispatch<React.SetStateAction<SoilTelemetry>>;
  telemetryHistory: Array<{
    time: string;
    moisture: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    soil_temp: number;
    ph: number;
  }>;
  weather: WeatherData | null;
  isLoadingWeather: boolean;
  refreshWeather: () => Promise<void>;
  detectGPSLocation: () => Promise<void>;
  
  // Unique Sensor Code & Multi-Probe Hub
  pairingCode: string;
  setPairingCode: (code: string) => void;
  pairedSensors: SensorDevice[];
  activeSensorId: string | 'all';
  setActiveSensorId: (id: string | 'all') => void;
  pairNewSensor: (sensor: SensorDevice) => void;
  removeSensor: (id: string) => void;
  isPairingModalOpen: boolean;
  setIsPairingModalOpen: (open: boolean) => void;

  // Simulation Controls
  isSimulationMode: boolean;
  setIsSimulationMode: (mode: boolean) => void;
  applyPreset: (preset: 'optimal' | 'drought' | 'waterlog' | 'npk_low' | 'heat') => void;
  updateTelemetryParam: (key: keyof SoilTelemetry, value: number) => void;

  // Irrigation Controller
  irrigationZones: IrrigationSchedule[];
  startIrrigation: (zoneName: string, durationMinutes: number) => void;
  stopIrrigation: (zoneName: string) => void;
  toggleAutomation: (zoneName: string) => void;
  totalWaterSavedLitres: number;

  // Fertilizer & Yield Computations
  fertilizerCalculation: FertilizerCalculation;
  yieldScore: number;
  predictedYieldQPerAcre: number;

  // Alerts
  alerts: AnomalyAlert[];
  dismissAlert: (id: string) => void;
  handleAlertAction: (alert: AnomalyAlert) => void;
  unreadAlertsCount: number;

  // Modals state
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;
  isSupabaseLive: boolean;
}

const DEFAULT_PAIRING_CODE = 'AGRO-KA-8842';

const DEFAULT_PROFILE: FarmerProfile = {
  id: 'demo-farmer-001',
  farmer_name: 'Ramesh Gowda',
  phone: '+91 98450 12345',
  email: 'ramesh.gowda@agrosense.in',
  state: 'Karnataka',
  district: 'Mandya',
  village: 'Shivalli Village',
  farm_size_acres: 3.5,
  soil_type: 'Red Sandy Loam',
  primary_crop: 'Sugarcane',
  sowing_date: new Date(Date.now() - 45 * 86400000).toISOString().split('T')[0],
  irrigation_type: 'Drip Irrigation',
  preferred_language: 'kn',
  hardware_pairing_code: DEFAULT_PAIRING_CODE,
  is_demo: true,
};

const INITIAL_SENSORS: SensorDevice[] = [
  {
    id: 'sensor-01',
    sensor_id: 'PROBE-01',
    sensor_name: 'North Main Field Probe',
    pairing_code: DEFAULT_PAIRING_CODE,
    zone_name: 'Zone 1 - Main Field',
    depth_cm: 25,
    status: 'online',
    battery_level: 92,
    signal_strength: -68,
    last_ping: '1 min ago',
    readings: {
      moisture: 38.0,
      nitrogen: 48.5,
      phosphorus: 32.0,
      potassium: 175.0,
      ph: 6.7,
      soil_temp: 24.8,
      ambient_temp: 31.5,
      ec: 1.15,
    },
  },
  {
    id: 'sensor-02',
    sensor_id: 'PROBE-02',
    sensor_name: 'South Drip Line Probe',
    pairing_code: DEFAULT_PAIRING_CODE,
    zone_name: 'Zone 1 - Main Field',
    depth_cm: 20,
    status: 'online',
    battery_level: 88,
    signal_strength: -72,
    last_ping: '3 mins ago',
    readings: {
      moisture: 36.5,
      nitrogen: 52.0,
      phosphorus: 30.5,
      potassium: 180.0,
      ph: 6.8,
      soil_temp: 25.1,
      ambient_temp: 31.5,
      ec: 1.10,
    },
  },
  {
    id: 'sensor-03',
    sensor_id: 'PROBE-03',
    sensor_name: 'Vegetable Drip Patch Probe',
    pairing_code: DEFAULT_PAIRING_CODE,
    zone_name: 'Zone 2 - Drip Vegetable Patch',
    depth_cm: 15,
    status: 'online',
    battery_level: 96,
    signal_strength: -60,
    last_ping: 'Just now',
    readings: {
      moisture: 42.0,
      nitrogen: 45.0,
      phosphorus: 34.0,
      potassium: 170.0,
      ph: 6.6,
      soil_temp: 24.2,
      ambient_temp: 31.5,
      ec: 1.20,
    },
  },
];

const FarmContext = createContext<FarmContextType | undefined>(undefined);

export const FarmProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { language, setLanguage, t, speak } = useLanguage();

  const [profile, setProfile] = useState<FarmerProfile>(() => {
    const saved = localStorage.getItem('agrosense_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return DEFAULT_PROFILE;
  });

  const [pairingCode, setPairingCodeState] = useState<string>(() => {
    return profile.hardware_pairing_code || DEFAULT_PAIRING_CODE;
  });

  const [pairedSensors, setPairedSensors] = useState<SensorDevice[]>(() => {
    const saved = localStorage.getItem('agrosense_sensors');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_SENSORS;
  });

  const [activeSensorId, setActiveSensorId] = useState<string | 'all'>('all');
  const [isPairingModalOpen, setIsPairingModalOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isSimulationMode, setIsSimulationMode] = useState<boolean>(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(false);
  const [totalWaterSavedLitres, setTotalWaterSavedLitres] = useState<number>(14200);

  // Compute active telemetry based on selected sensor probe or aggregated average
  const [telemetry, setTelemetry] = useState<SoilTelemetry>(() => {
    return {
      sensor_id: 'ALL-SENSORS-AVG',
      pairing_code: DEFAULT_PAIRING_CODE,
      zone_name: 'Aggregated Farm Average',
      nitrogen: 48.5,
      phosphorus: 32.0,
      potassium: 175.0,
      moisture: 38.0,
      ph: 6.7,
      soil_temp: 24.8,
      ambient_temp: 31.5,
      ec: 1.15,
      battery_level: 92,
      signal_strength: -68,
      recorded_at: new Date().toISOString(),
    };
  });

  // Supabase Realtime Listeners for Live IoT Hardware
  useEffect(() => {
    const client = supabase;
    if (!isSupabaseConfigured || !client) return;

    // 1. Initial fetch from Supabase
    const fetchInitialSupabaseData = async () => {
      try {
        const { data: serverSensors } = await client
          .from('sensors')
          .select('*')
          .eq('pairing_code', pairingCode);

        if (serverSensors && serverSensors.length > 0) {
          const mapped: SensorDevice[] = serverSensors.map((s: any) => ({
            id: s.id,
            sensor_id: s.sensor_id,
            sensor_name: s.sensor_name,
            pairing_code: s.pairing_code,
            zone_name: s.zone_name,
            depth_cm: s.depth_cm || 20,
            status: s.status || 'online',
            battery_level: Number(s.battery_level) || 90,
            signal_strength: Number(s.signal_strength) || -65,
            last_ping: 'Live Cloud',
            readings: {
              moisture: 40,
              nitrogen: 50,
              phosphorus: 30,
              potassium: 170,
              ph: 6.8,
              soil_temp: 25,
              ambient_temp: 31,
              ec: 1.1,
            },
          }));
          setPairedSensors(mapped);
        }

        // Fetch latest telemetry for this pairing code
        const { data: latestTelemetry } = await client
          .from('soil_telemetry')
          .select('*')
          .eq('pairing_code', pairingCode)
          .order('recorded_at', { ascending: false })
          .limit(1);

        if (latestTelemetry && latestTelemetry.length > 0) {
          const t = latestTelemetry[0];
          setTelemetry({
            sensor_id: t.sensor_id,
            pairing_code: t.pairing_code,
            zone_name: t.zone_name,
            nitrogen: Number(t.nitrogen),
            phosphorus: Number(t.phosphorus),
            potassium: Number(t.potassium),
            moisture: Number(t.moisture),
            ph: Number(t.ph),
            soil_temp: Number(t.soil_temp),
            ambient_temp: Number(t.ambient_temp),
            ec: Number(t.ec),
            battery_level: Number(t.battery_level),
            signal_strength: Number(t.signal_strength),
            recorded_at: t.recorded_at,
          });
        }
      } catch (err) {
        console.warn('Supabase fetch error:', err);
      }
    };

    fetchInitialSupabaseData();

    // 2. Realtime subscription to live soil telemetry incoming from physical hardware
    const telemetrySubscription = client
      .channel(`telemetry-${pairingCode}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'soil_telemetry',
          filter: `pairing_code=eq.${pairingCode}`,
        },
        (payload) => {
          const newRec = payload.new as any;
          if (newRec) {
            setTelemetry({
              sensor_id: newRec.sensor_id,
              pairing_code: newRec.pairing_code,
              zone_name: newRec.zone_name,
              nitrogen: Number(newRec.nitrogen),
              phosphorus: Number(newRec.phosphorus),
              potassium: Number(newRec.potassium),
              moisture: Number(newRec.moisture),
              ph: Number(newRec.ph),
              soil_temp: Number(newRec.soil_temp),
              ambient_temp: Number(newRec.ambient_temp),
              ec: Number(newRec.ec),
              battery_level: Number(newRec.battery_level),
              signal_strength: Number(newRec.signal_strength),
              recorded_at: newRec.recorded_at,
            });
          }
        }
      )
      .subscribe();

    return () => {
      client.removeChannel(telemetrySubscription);
    };
  }, [pairingCode]);

  const setPairingCode = (code: string) => {
    setPairingCodeState(code);
    updateProfile({ hardware_pairing_code: code });
    setPairedSensors((prev) =>
      prev.map((s) => ({ ...s, pairing_code: code }))
    );
  };

  const pairNewSensor = async (sensor: SensorDevice) => {
    setPairedSensors((prev) => {
      const updated = [...prev, sensor];
      try { localStorage.setItem('agrosense_sensors', JSON.stringify(updated)); } catch (e) {}
      return updated;
    });

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('sensors').upsert({
          pairing_code: sensor.pairing_code,
          sensor_id: sensor.sensor_id,
          sensor_name: sensor.sensor_name,
          zone_name: sensor.zone_name,
          depth_cm: sensor.depth_cm,
          battery_level: sensor.battery_level,
          signal_strength: sensor.signal_strength,
        });
      } catch (err) {
        console.warn('Supabase sensor insert error:', err);
      }
    }
  };

  const removeSensor = async (id: string) => {
    setPairedSensors((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      try { localStorage.setItem('agrosense_sensors', JSON.stringify(updated)); } catch (e) {}
      return updated;
    });
    if (activeSensorId === id) {
      setActiveSensorId('all');
    }

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('sensors').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase sensor delete error:', err);
      }
    }
  };

  // Sync telemetry when activeSensorId or sensors change
  useEffect(() => {
    if (isSimulationMode) return;

    if (activeSensorId === 'all') {
      if (pairedSensors.length === 0) return;
      const avgM = pairedSensors.reduce((sum, s) => sum + s.readings.moisture, 0) / pairedSensors.length;
      const avgN = pairedSensors.reduce((sum, s) => sum + s.readings.nitrogen, 0) / pairedSensors.length;
      const avgP = pairedSensors.reduce((sum, s) => sum + s.readings.phosphorus, 0) / pairedSensors.length;
      const avgK = pairedSensors.reduce((sum, s) => sum + s.readings.potassium, 0) / pairedSensors.length;
      const avgPh = pairedSensors.reduce((sum, s) => sum + s.readings.ph, 0) / pairedSensors.length;
      const avgSoilTemp = pairedSensors.reduce((sum, s) => sum + s.readings.soil_temp, 0) / pairedSensors.length;
      const avgAmbTemp = pairedSensors.reduce((sum, s) => sum + s.readings.ambient_temp, 0) / pairedSensors.length;
      const avgEc = pairedSensors.reduce((sum, s) => sum + s.readings.ec, 0) / pairedSensors.length;
      const avgBattery = pairedSensors.reduce((sum, s) => sum + s.battery_level, 0) / pairedSensors.length;

      setTelemetry({
        sensor_id: `${pairedSensors.length} Probes Linked (${pairingCode})`,
        pairing_code: pairingCode,
        zone_name: 'All Farm Zones (Average)',
        nitrogen: Number(avgN.toFixed(1)),
        phosphorus: Number(avgP.toFixed(1)),
        potassium: Number(avgK.toFixed(1)),
        moisture: Number(avgM.toFixed(1)),
        ph: Number(avgPh.toFixed(2)),
        soil_temp: Number(avgSoilTemp.toFixed(1)),
        ambient_temp: Number(avgAmbTemp.toFixed(1)),
        ec: Number(avgEc.toFixed(2)),
        battery_level: Math.round(avgBattery),
        signal_strength: -66,
        recorded_at: new Date().toISOString(),
      });
    } else {
      const found = pairedSensors.find((s) => s.sensor_id === activeSensorId);
      if (found) {
        setTelemetry({
          sensor_id: `${found.sensor_id} (${pairingCode})`,
          pairing_code: pairingCode,
          zone_name: found.zone_name,
          nitrogen: found.readings.nitrogen,
          phosphorus: found.readings.phosphorus,
          potassium: found.readings.potassium,
          moisture: found.readings.moisture,
          ph: found.readings.ph,
          soil_temp: found.readings.soil_temp,
          ambient_temp: found.readings.ambient_temp,
          ec: found.readings.ec,
          battery_level: found.battery_level,
          signal_strength: found.signal_strength,
          recorded_at: new Date().toISOString(),
        });
      }
    }
  }, [activeSensorId, pairedSensors, pairingCode, isSimulationMode]);

  const [irrigationZones, setIrrigationZones] = useState<IrrigationSchedule[]>([
    {
      id: 'zone-1',
      zone_name: 'Zone 1 - Main Crop Field',
      duration_minutes: 30,
      target_moisture: 55,
      status: 'Idle',
      automated: true,
      trigger_reason: 'Soil moisture threshold check',
      water_litres_dispensed: 3200,
      water_litres_saved: 8400,
      scheduled_at: '6:30 PM Today',
    },
    {
      id: 'zone-2',
      zone_name: 'Zone 2 - Drip Vegetable Patch',
      duration_minutes: 20,
      target_moisture: 50,
      status: 'Idle',
      automated: true,
      trigger_reason: 'ET0 Evapotranspiration schedule',
      water_litres_dispensed: 1800,
      water_litres_saved: 5800,
      scheduled_at: '7:00 AM Tomorrow',
    },
  ]);

  const [alerts, setAlerts] = useState<AnomalyAlert[]>([]);

  // Telemetry 24-hour historical log
  const [telemetryHistory] = useState(() => {
    return Array.from({ length: 12 }).map((_, i) => {
      const hr = (new Date().getHours() - (11 - i) * 2 + 24) % 24;
      const period = hr >= 12 ? 'PM' : 'AM';
      const displayHr = hr % 12 === 0 ? 12 : hr % 12;
      return {
        time: `${displayHr}:00 ${period}`,
        moisture: Math.min(65, Math.max(28, 42 + Math.round(8 * Math.sin(i * 0.6)))),
        nitrogen: Math.min(65, Math.max(30, 48 + Math.round(5 * Math.cos(i * 0.5)))),
        phosphorus: 32 + (i % 3),
        potassium: 175 + (i % 8) - 4,
        soil_temp: Number((23.5 + 4 * Math.sin((i / 12) * Math.PI)).toFixed(1)),
        ph: Number((6.6 + (i % 4) * 0.05).toFixed(2)),
      };
    });
  });

  const activeCrop = getCropById(profile.primary_crop);

  // Weather fetching
  const refreshWeather = useCallback(async () => {
    setIsLoadingWeather(true);
    const loc = findLocationByName(profile.district);
    const data = await fetchWeatherData(loc.latitude, loc.longitude, `${profile.district}, ${profile.state}`);
    setWeather(data);
    setIsLoadingWeather(false);
  }, [profile.district, profile.state]);

  useEffect(() => {
    refreshWeather();
  }, [refreshWeather]);

  const detectGPSLocation = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setIsLoadingWeather(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const data = await fetchWeatherData(latitude, longitude, 'My Farm GPS Location');
        setWeather(data);
        setIsLoadingWeather(false);
      },
      (err) => {
        console.warn('GPS location error:', err);
        setIsLoadingWeather(false);
        alert('Could not access GPS location. Please ensure location permissions are granted.');
      }
    );
  };

  // Profile management & Supabase sync
  const updateProfile = async (updates: Partial<FarmerProfile>) => {
    const updated = { ...profile, ...updates };
    setProfile(updated);
    try {
      localStorage.setItem('agrosense_profile', JSON.stringify(updated));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }

    if (updates.preferred_language && updates.preferred_language !== language) {
      setLanguage(updates.preferred_language);
    }

    if (isSupabaseConfigured && supabase && !profile.is_demo) {
      try {
        await supabase.from('profiles').upsert(updated);
      } catch (err) {
        console.warn('Supabase profile sync failed:', err);
      }
    }
  };

  // Anomaly evaluation engine
  useEffect(() => {
    const newAlerts: AnomalyAlert[] = [];

    // 1. Moisture alert
    const minMoisture = activeCrop.optimal_moisture_range[0];
    if (telemetry.moisture < minMoisture) {
      newAlerts.push({
        id: 'alert-moisture-low',
        type: 'MOISTURE_CRITICAL',
        severity: telemetry.moisture < minMoisture - 10 ? 'critical' : 'warning',
        title_key: 'alert_moisture_low_title',
        message_key: 'alert_moisture_low_msg',
        params: {
          moisture: Math.round(telemetry.moisture),
          threshold: minMoisture,
        },
        action_label_key: 'action_irrigate',
        action_type: 'START_IRRIGATION',
        created_at: new Date().toISOString(),
        is_read: false,
      });
    }

    // 2. Weather Rain Delay advisory
    const tomorrowRain = weather?.daily?.[1]?.rain_probability ?? 0;
    if (tomorrowRain >= 60) {
      newAlerts.push({
        id: 'alert-rain-delay',
        type: 'WEATHER_RAIN_DELAY',
        severity: 'info',
        title_key: 'alert_rain_delay_title',
        message_key: 'alert_rain_delay_msg',
        params: {
          rain_prob: tomorrowRain,
        },
        action_label_key: 'action_postpone',
        action_type: 'POSTPONE_IRRIGATION',
        created_at: new Date().toISOString(),
        is_read: false,
      });
    }

    // 3. NPK Deficit
    const minN = activeCrop.optimal_n_range[0];
    if (telemetry.nitrogen < minN) {
      newAlerts.push({
        id: 'alert-npk-deficit',
        type: 'NPK_DEFICIT',
        severity: 'warning',
        title_key: 'alert_npk_deficit_title',
        message_key: 'alert_npk_deficit_msg',
        params: {
          crop: activeCrop.name,
        },
        action_label_key: 'action_fertilize',
        action_type: 'NAVIGATE_FERTILIZER',
        created_at: new Date().toISOString(),
        is_read: false,
      });
    }

    // 4. pH Imbalance
    if (telemetry.ph < 5.8) {
      newAlerts.push({
        id: 'alert-ph-acidic',
        type: 'PH_IMBALANCE',
        severity: 'warning',
        title_key: 'alert_ph_stress_title',
        message_key: 'alert_ph_stress_msg',
        params: {
          ph: telemetry.ph.toFixed(1),
        },
        action_label_key: 'action_fertilize',
        action_type: 'NAVIGATE_FERTILIZER',
        created_at: new Date().toISOString(),
        is_read: false,
      });
    }

    // 5. Heat Stress
    if (telemetry.ambient_temp >= 36) {
      newAlerts.push({
        id: 'alert-heat-stress',
        type: 'HEAT_STRESS',
        severity: 'warning',
        title_key: 'alert_heat_stress_title',
        message_key: 'alert_heat_stress_msg',
        params: {
          temp: Math.round(telemetry.ambient_temp),
        },
        action_label_key: 'action_irrigate',
        action_type: 'START_IRRIGATION',
        created_at: new Date().toISOString(),
        is_read: false,
      });
    }

    setAlerts(newAlerts);
  }, [telemetry, weather, activeCrop]);

  // Live IoT Probe Simulation interval (fallback when in offline / simulation mode)
  useEffect(() => {
    if (isSimulationMode) return;

    const interval = setInterval(() => {
      setPairedSensors((sensors) =>
        sensors.map((s) => {
          const deltaM = (Math.random() - 0.52) * 0.3;
          const deltaN = (Math.random() - 0.5) * 0.2;
          const deltaP = (Math.random() - 0.5) * 0.1;
          const deltaK = (Math.random() - 0.5) * 0.3;
          const deltaTemp = (Math.random() - 0.5) * 0.15;

          return {
            ...s,
            readings: {
              ...s.readings,
              moisture: Math.max(12, Math.min(88, Number((s.readings.moisture + deltaM).toFixed(1)))),
              nitrogen: Math.max(10, Math.min(100, Number((s.readings.nitrogen + deltaN).toFixed(1)))),
              phosphorus: Math.max(5, Math.min(80, Number((s.readings.phosphorus + deltaP).toFixed(1)))),
              potassium: Math.max(50, Math.min(300, Number((s.readings.potassium + deltaK).toFixed(1)))),
              soil_temp: Number((s.readings.soil_temp + deltaTemp).toFixed(1)),
            },
            last_ping: 'Just now',
          };
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isSimulationMode]);

  // Irrigation timer ticker
  useEffect(() => {
    const activeInterval = setInterval(() => {
      setIrrigationZones((zones) =>
        zones.map((zone) => {
          if (zone.status === 'Active') {
            const rem = (zone.time_remaining_seconds ?? zone.duration_minutes * 60) - 1;
            if (rem <= 0) {
              setTelemetry((t) => ({ ...t, moisture: Math.min(75, t.moisture + 18) }));
              return {
                ...zone,
                status: 'Completed',
                water_litres_dispensed: zone.water_litres_dispensed + 450,
                time_remaining_seconds: 0,
              };
            }
            return { ...zone, time_remaining_seconds: rem };
          }
          return zone;
        })
      );
    }, 1000);

    return () => clearInterval(activeInterval);
  }, []);

  const startIrrigation = (zoneName: string, durationMinutes: number) => {
    setIrrigationZones((zones) =>
      zones.map((z) =>
        z.zone_name === zoneName
          ? {
              ...z,
              status: 'Active',
              duration_minutes: durationMinutes,
              time_remaining_seconds: durationMinutes * 60,
            }
          : z
      )
    );
  };

  const stopIrrigation = (zoneName: string) => {
    setIrrigationZones((zones) =>
      zones.map((z) =>
        z.zone_name === zoneName
          ? { ...z, status: 'Idle', time_remaining_seconds: 0 }
          : z
      )
    );
  };

  const toggleAutomation = (zoneName: string) => {
    setIrrigationZones((zones) =>
      zones.map((z) =>
        z.zone_name === zoneName ? { ...z, automated: !z.automated } : z
      )
    );
  };

  // Simulator Presets
  const applyPreset = (preset: 'optimal' | 'drought' | 'waterlog' | 'npk_low' | 'heat') => {
    setIsSimulationMode(true);
    switch (preset) {
      case 'optimal':
        setTelemetry((prev) => ({
          ...prev,
          moisture: 52.0,
          nitrogen: 55.0,
          phosphorus: 38.0,
          potassium: 190.0,
          ph: 6.8,
          soil_temp: 24.0,
          ambient_temp: 29.5,
          ec: 1.1,
        }));
        break;
      case 'drought':
        setTelemetry((prev) => ({
          ...prev,
          moisture: 18.5,
          soil_temp: 32.5,
          ambient_temp: 39.0,
          ec: 1.8,
        }));
        break;
      case 'waterlog':
        setTelemetry((prev) => ({
          ...prev,
          moisture: 84.0,
          soil_temp: 21.0,
          ph: 5.6,
          ec: 0.8,
        }));
        break;
      case 'npk_low':
        setTelemetry((prev) => ({
          ...prev,
          nitrogen: 18.0,
          phosphorus: 12.0,
          potassium: 85.0,
        }));
        break;
      case 'heat':
        setTelemetry((prev) => ({
          ...prev,
          ambient_temp: 41.5,
          soil_temp: 34.0,
          moisture: 26.0,
          ec: 2.8,
        }));
        break;
    }
  };

  const updateTelemetryParam = (key: keyof SoilTelemetry, value: number) => {
    setIsSimulationMode(true);
    setTelemetry((prev) => ({ ...prev, [key]: value }));
  };

  // Fertilizer computation engine
  const fertilizerCalculation: FertilizerCalculation = (() => {
    const acres = profile.farm_size_acres || 1;
    const targetN = (activeCrop.optimal_n_range[0] + activeCrop.optimal_n_range[1]) / 2;
    const targetP = (activeCrop.optimal_p_range[0] + activeCrop.optimal_p_range[1]) / 2;
    const targetK = (activeCrop.optimal_k_range[0] + activeCrop.optimal_k_range[1]) / 2;

    const defN = Math.max(0, targetN - telemetry.nitrogen);
    const defP = Math.max(0, targetP - telemetry.phosphorus);
    const defK = Math.max(0, targetK - telemetry.potassium);

    const dapKgPerAcre = Math.round((defP * 2.29) / 0.46);
    const nFromDap = dapKgPerAcre * 0.18;
    const remN = Math.max(0, defN * 2.2 - nFromDap);
    const ureaKgPerAcre = Math.round(remN / 0.46);
    const mopKgPerAcre = Math.round((defK * 1.2) / 0.60);

    const ureaBags = Math.max(1, Math.ceil((ureaKgPerAcre * acres) / 50));
    const dapBags = Math.max(1, Math.ceil((dapKgPerAcre * acres) / 50));
    const mopBags = Math.max(1, Math.ceil((mopKgPerAcre * acres) / 50));
    const zincKg = Math.round(5 * acres);
    const compostTonnes = Math.round(2 * acres);

    const totalCost = ureaBags * 266 + dapBags * 1350 + mopBags * 1700 + zincKg * 80 + compostTonnes * 1200;

    return {
      crop_name: activeCrop.name,
      farm_size_acres: acres,
      soil_n: Math.round(telemetry.nitrogen),
      soil_p: Math.round(telemetry.phosphorus),
      soil_k: Math.round(telemetry.potassium),
      target_n: Math.round(targetN),
      target_p: Math.round(targetP),
      target_k: Math.round(targetK),
      deficits: {
        n_kg_per_acre: Math.round(defN),
        p_kg_per_acre: Math.round(defP),
        k_kg_per_acre: Math.round(defK),
      },
      bags_recommended: {
        urea_50kg_bags: ureaBags,
        dap_50kg_bags: dapBags,
        mop_50kg_bags: mopBags,
        zinc_kg: zincKg,
        organic_manure_tonnes: compostTonnes,
      },
      cost_estimate_inr: totalCost,
      stages: [
        {
          stage_name_key: 'stage_basal',
          timing: 'At Sowing / Bed Prep',
          urea_split_kg: 0,
          dap_split_kg: Math.round(dapKgPerAcre * acres),
          mop_split_kg: Math.round(mopKgPerAcre * 0.5 * acres),
          note_key: 'fert_note_basal',
        },
        {
          stage_name_key: 'stage_tillering',
          timing: '30-40 Days After Sowing',
          urea_split_kg: Math.round(ureaKgPerAcre * 0.5 * acres),
          dap_split_kg: 0,
          mop_split_kg: 0,
          note_key: 'fert_note_tillering',
        },
        {
          stage_name_key: 'stage_flowering',
          timing: '60-70 Days / Flowering',
          urea_split_kg: Math.round(ureaKgPerAcre * 0.5 * acres),
          dap_split_kg: 0,
          mop_split_kg: Math.round(mopKgPerAcre * 0.5 * acres),
          note_key: 'fert_note_flowering',
        },
      ],
    };
  })();

  // Yield score computation (0-100%)
  const { yieldScore, predictedYieldQPerAcre } = (() => {
    const [minM, maxM] = activeCrop.optimal_moisture_range;
    let moistureScore = 100;
    if (telemetry.moisture < minM) {
      moistureScore = Math.max(20, 100 - (minM - telemetry.moisture) * 3.5);
    } else if (telemetry.moisture > maxM) {
      moistureScore = Math.max(30, 100 - (telemetry.moisture - maxM) * 3);
    }

    const nRatio = Math.min(1.2, telemetry.nitrogen / ((activeCrop.optimal_n_range[0] + activeCrop.optimal_n_range[1]) / 2));
    const pRatio = Math.min(1.2, telemetry.phosphorus / ((activeCrop.optimal_p_range[0] + activeCrop.optimal_p_range[1]) / 2));
    const kRatio = Math.min(1.2, telemetry.potassium / ((activeCrop.optimal_k_range[0] + activeCrop.optimal_k_range[1]) / 2));
    const npkScore = Math.min(100, Math.round(((nRatio + pRatio + kRatio) / 3) * 100));

    const [minPh, maxPh] = activeCrop.optimal_ph_range;
    let phScore = 100;
    if (telemetry.ph < minPh) phScore = Math.max(30, 100 - (minPh - telemetry.ph) * 45);
    if (telemetry.ph > maxPh) phScore = Math.max(30, 100 - (telemetry.ph - maxPh) * 40);

    let weatherScore = 90;
    if (telemetry.ambient_temp > 37) weatherScore -= 20;
    if (weather?.current.relative_humidity && weather.current.relative_humidity > 88) weatherScore -= 10;

    let ecScore = 100;
    if (telemetry.ec > 2.0) ecScore = Math.max(20, 100 - (telemetry.ec - 2.0) * 35);

    const compositeScore = Math.round(
      moistureScore * 0.30 +
      npkScore * 0.30 +
      phScore * 0.15 +
      weatherScore * 0.15 +
      ecScore * 0.10
    );

    const clampedScore = Math.min(98, Math.max(25, compositeScore));
    const predYield = Number(((activeCrop.target_yield_quintals_per_acre * clampedScore) / 100).toFixed(1));

    return { yieldScore: clampedScore, predictedYieldQPerAcre: predYield };
  })();

  const dismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleAlertAction = (alert: AnomalyAlert) => {
    if (alert.action_type === 'START_IRRIGATION') {
      startIrrigation('Zone 1 - Main Crop Field', 30);
      speak(t('valve_status_active'));
      dismissAlert(alert.id);
    } else if (alert.action_type === 'POSTPONE_IRRIGATION') {
      setIrrigationZones((zones) =>
        zones.map((z) => ({ ...z, status: 'Postponed' as any }))
      );
      setTotalWaterSavedLitres((prev) => prev + 1200);
      speak(t('valve_status_postponed'));
      dismissAlert(alert.id);
    } else if (alert.action_type === 'NAVIGATE_FERTILIZER') {
      dismissAlert(alert.id);
    }
  };

  const unreadAlertsCount = alerts.length;
  const isSupabaseLive = isSupabaseConfigured;

  return (
    <FarmContext.Provider
      value={{
        profile,
        updateProfile,
        activeCrop,
        telemetry,
        setTelemetry,
        telemetryHistory,
        weather,
        isLoadingWeather,
        refreshWeather,
        detectGPSLocation,
        pairingCode,
        setPairingCode,
        pairedSensors,
        activeSensorId,
        setActiveSensorId,
        pairNewSensor,
        removeSensor,
        isPairingModalOpen,
        setIsPairingModalOpen,
        isSimulationMode,
        setIsSimulationMode,
        applyPreset,
        updateTelemetryParam,
        irrigationZones,
        startIrrigation,
        stopIrrigation,
        toggleAutomation,
        totalWaterSavedLitres,
        fertilizerCalculation,
        yieldScore,
        predictedYieldQPerAcre,
        alerts,
        dismissAlert,
        handleAlertAction,
        unreadAlertsCount,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isProfileModalOpen,
        setIsProfileModalOpen,
        isSupabaseLive,
      }}
    >
      {children}
    </FarmContext.Provider>
  );
};

export const useFarm = (): FarmContextType => {
  const context = useContext(FarmContext);
  if (!context) {
    throw new Error('useFarm must be used within a FarmProvider');
  }
  return context;
};
