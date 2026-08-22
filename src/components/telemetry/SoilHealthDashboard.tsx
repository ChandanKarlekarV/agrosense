import React from 'react';
import { 
  Droplets, 
  Sparkles, 
  FlaskConical, 
  Thermometer, 
  Zap, 
  BatteryCharging, 
  Radio, 
  MapPin, 
  Layers,
  Sprout,
  Cpu
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';
import { GaugeCard } from './GaugeCard';
import { AnomalyAlerts } from './AnomalyAlerts';
import { SimulatorControls } from './SimulatorControls';
import { TelemetryCharts } from './TelemetryCharts';
import { SensorSelectorBar } from './SensorSelectorBar';

export const SoilHealthDashboard: React.FC = () => {
  const { t } = useLanguage();
  const { telemetry, activeCrop, profile, setIsPairingModalOpen, pairingCode } = useFarm();

  // Helper to determine status for each gauge
  const getMoistureStatus = (val: number): { status: 'optimal' | 'good' | 'attention' | 'critical'; text: string; subtext: string } => {
    const [min, max] = activeCrop.optimal_moisture_range;
    if (val >= min && val <= max) {
      return { status: 'optimal', text: t('status_optimal'), subtext: `Optimal moisture for active ${activeCrop.name} root zone.` };
    }
    if (val < min - 10) {
      return { status: 'critical', text: t('status_critical'), subtext: `Severe moisture deficit. Irrigation recommended within 2 hours.` };
    }
    if (val < min) {
      return { status: 'attention', text: t('status_attention'), subtext: `Moisture below optimal threshold (${min}%). Schedule drip cycle.` };
    }
    if (val > max + 15) {
      return { status: 'critical', text: t('status_critical'), subtext: `Waterlogging detected. Ensure trench drainage to prevent root hypoxia.` };
    }
    return { status: 'attention', text: t('status_attention'), subtext: `Moisture slightly above optimal. Withhold water.` };
  };

  const getNStatus = (val: number): { status: 'optimal' | 'good' | 'attention' | 'critical'; text: string; subtext: string } => {
    const [min, max] = activeCrop.optimal_n_range;
    if (val >= min && val <= max) {
      return { status: 'optimal', text: t('status_optimal'), subtext: `Nitrogen levels balanced for vegetative canopy growth.` };
    }
    if (val < min) {
      return { status: 'attention', text: t('status_low'), subtext: `Nitrogen deficit. Top-dress with Urea or liquid neem-coated fertilizer.` };
    }
    return { status: 'attention', text: t('status_high'), subtext: `Excess nitrogen. Avoid further urea application to prevent lodging.` };
  };

  const getPStatus = (val: number): { status: 'optimal' | 'good' | 'attention' | 'critical'; text: string; subtext: string } => {
    const [min, max] = activeCrop.optimal_p_range;
    if (val >= min && val <= max) {
      return { status: 'optimal', text: t('status_optimal'), subtext: `Phosphorus adequate for robust root establishment and energy transfer.` };
    }
    if (val < min) {
      return { status: 'attention', text: t('status_low'), subtext: `Phosphorus deficit. Apply DAP or Single Super Phosphate (SSP).` };
    }
    return { status: 'good', text: t('status_good'), subtext: `Phosphorus abundant in soil reserves.` };
  };

  const getKStatus = (val: number): { status: 'optimal' | 'good' | 'attention' | 'critical'; text: string; subtext: string } => {
    const [min, max] = activeCrop.optimal_k_range;
    if (val >= min && val <= max) {
      return { status: 'optimal', text: t('status_optimal'), subtext: `Potassium optimal for drought resistance and fruit weight.` };
    }
    if (val < min) {
      return { status: 'attention', text: t('status_low'), subtext: `Potassium deficit. Apply MOP (Muriate of Potash) before flowering.` };
    }
    return { status: 'good', text: t('status_good'), subtext: `Potassium reserve sufficient.` };
  };

  const getPhStatus = (val: number): { status: 'optimal' | 'good' | 'attention' | 'critical'; text: string; subtext: string } => {
    const [min, max] = activeCrop.optimal_ph_range;
    if (val >= min && val <= max) {
      return { status: 'optimal', text: t('ph_neutral'), subtext: `Soil pH is balanced (${val}). Excellent micronutrient bioavailability.` };
    }
    if (val < min) {
      return { status: 'attention', text: t('ph_acidic'), subtext: `Soil is acidic (${val}). Broadcast agricultural lime or dolomite.` };
    }
    return { status: 'attention', text: t('ph_alkaline'), subtext: `Soil is alkaline (${val}). Apply agricultural gypsum and organic manure.` };
  };

  const moistureStatus = getMoistureStatus(telemetry.moisture);
  const nStatus = getNStatus(telemetry.nitrogen);
  const pStatus = getPStatus(telemetry.phosphorus);
  const kStatus = getKStatus(telemetry.potassium);
  const phStatus = getPhStatus(telemetry.ph);

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Farm Field Metadata & Hardware Hub */}
      <div className="bg-gradient-to-r from-agri-800 via-agri-900 to-agri-950 rounded-2xl p-5 sm:p-6 text-white shadow-lg shadow-agri-950/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-white/20 text-white backdrop-blur-md">
                {telemetry.sensor_id}
              </span>
              <span className="text-xs font-semibold text-agri-200">
                {telemetry.zone_name}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              {profile.farmer_name} • {profile.village || profile.district}
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-agri-100 font-medium">
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-agri-300" />
                <span>{profile.district}, {profile.state}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Sprout className="w-3.5 h-3.5 text-agri-300" />
                <span>{profile.farm_size_acres} Acres • {activeCrop.icon} {activeCrop.name}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Layers className="w-3.5 h-3.5 text-agri-300" />
                <span>{profile.soil_type}</span>
              </span>
            </div>
          </div>

          {/* IoT Probe Hardware Status Badges & Manage Sensor Button */}
          <div className="flex items-center space-x-2 sm:space-x-3 bg-white/10 p-2.5 rounded-xl backdrop-blur-sm self-start md:self-auto">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-white px-2">
              <BatteryCharging className="w-4 h-4 text-emerald-400" />
              <span>{Math.round(telemetry.battery_level)}% Solar</span>
            </div>
            <div className="h-4 w-px bg-white/20" />
            <div className="flex items-center space-x-1.5 text-xs font-bold text-white px-2">
              <Radio className="w-4 h-4 text-sky-400" />
              <span>{telemetry.signal_strength} dBm</span>
            </div>
            <div className="h-4 w-px bg-white/20" />
            <button
              onClick={() => setIsPairingModalOpen(true)}
              className="px-2.5 py-1 bg-teal-500/30 hover:bg-teal-500/50 text-teal-200 rounded-lg text-xs font-extrabold flex items-center space-x-1 transition-colors"
            >
              <Cpu className="w-3.5 h-3.5 text-teal-300" />
              <span className="font-mono">{pairingCode}</span>
            </button>
          </div>

        </div>
      </div>

      {/* Multi-Sensor Probe Switcher Bar */}
      <SensorSelectorBar />

      {/* Anomaly Alerts Box */}
      <AnomalyAlerts />

      {/* Simulator Controls (Active when in simulation mode) */}
      <SimulatorControls />

      {/* Primary Sensor Gauges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        {/* 1. Soil Moisture */}
        <GaugeCard
          title={t('moisture')}
          value={telemetry.moisture}
          unit="%"
          optimalRange={activeCrop.optimal_moisture_range}
          status={moistureStatus.status}
          statusText={moistureStatus.text}
          icon={Droplets}
          subtext={moistureStatus.subtext}
          min={0}
          max={100}
        />

        {/* 2. Nitrogen (N) */}
        <GaugeCard
          title={t('nitrogen')}
          value={telemetry.nitrogen}
          unit="mg/kg"
          optimalRange={activeCrop.optimal_n_range}
          status={nStatus.status}
          statusText={nStatus.text}
          icon={Sparkles}
          subtext={nStatus.subtext}
          min={0}
          max={120}
        />

        {/* 3. Phosphorus (P) */}
        <GaugeCard
          title={t('phosphorus')}
          value={telemetry.phosphorus}
          unit="mg/kg"
          optimalRange={activeCrop.optimal_p_range}
          status={pStatus.status}
          statusText={pStatus.text}
          icon={FlaskConical}
          subtext={pStatus.subtext}
          min={0}
          max={80}
        />

        {/* 4. Potassium (K) */}
        <GaugeCard
          title={t('potassium')}
          value={telemetry.potassium}
          unit="mg/kg"
          optimalRange={activeCrop.optimal_k_range}
          status={kStatus.status}
          statusText={kStatus.text}
          icon={Zap}
          subtext={kStatus.subtext}
          min={0}
          max={300}
        />

        {/* 5. Soil pH */}
        <GaugeCard
          title={t('soil_ph')}
          value={telemetry.ph}
          unit="pH"
          optimalRange={activeCrop.optimal_ph_range}
          status={phStatus.status}
          statusText={phStatus.text}
          icon={FlaskConical}
          subtext={phStatus.subtext}
          min={4}
          max={10}
        />

        {/* 6. Soil Temperature */}
        <GaugeCard
          title={t('soil_temp')}
          value={telemetry.soil_temp}
          unit="°C"
          optimalRange={[20, 30]}
          status={telemetry.soil_temp > 32 ? 'attention' : 'optimal'}
          statusText={telemetry.soil_temp > 32 ? t('status_high') : t('status_normal')}
          icon={Thermometer}
          subtext={`Ambient air temperature is ${telemetry.ambient_temp}°C.`}
          min={10}
          max={45}
        />

        {/* 7. Electrical Conductivity (EC / Salinity) */}
        <GaugeCard
          title={t('ec_salinity')}
          value={telemetry.ec}
          unit="dS/m"
          optimalRange={[0.8, 1.8]}
          status={telemetry.ec > 2.0 ? 'attention' : 'optimal'}
          statusText={telemetry.ec > 2.0 ? 'High Salinity' : t('status_good')}
          icon={Zap}
          subtext={telemetry.ec > 2.0 ? 'Elevated salts. Flush field with clean freshwater.' : 'Soil salinity is low and safe.'}
          min={0}
          max={4}
        />

        {/* 8. Probe Solar Battery */}
        <GaugeCard
          title={t('battery')}
          value={Math.round(telemetry.battery_level)}
          unit="%"
          status="good"
          statusText="Healthy"
          icon={BatteryCharging}
          subtext="Solar photovoltaic probe charging normally."
          min={0}
          max={100}
        />

      </div>

      {/* Telemetry Historical Trend Charts */}
      <TelemetryCharts />

    </div>
  );
};
