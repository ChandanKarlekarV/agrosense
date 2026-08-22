export type LanguageCode = 'en' | 'hi' | 'kn' | 'ta' | 'te' | 'mr' | 'bn' | 'gu' | 'ml';

export interface FarmerProfile {
  id: string;
  farmer_name: string;
  phone?: string;
  email?: string;
  state: string;
  district: string;
  village?: string;
  farm_size_acres: number;
  soil_type: string;
  primary_crop: string;
  sowing_date: string;
  irrigation_type: string;
  preferred_language: LanguageCode;
  hardware_pairing_code: string; // Unique Kit / Hub Code (e.g. AGRO-KA-8842)
  is_demo?: boolean;
}

export interface SensorDevice {
  id: string;
  sensor_id: string;          // e.g. 'PROBE-01'
  sensor_name: string;        // e.g. 'North Field Probe'
  pairing_code: string;       // Unique code uniting all sensors for this farmer
  zone_name: string;          // e.g. 'Zone 1 - Main Field'
  status: 'online' | 'syncing' | 'offline';
  depth_cm: number;           // e.g. 15cm, 30cm root zone
  battery_level: number;      // %
  signal_strength: number;    // dBm
  last_ping: string;
  readings: {
    moisture: number;         // %
    nitrogen: number;         // mg/kg
    phosphorus: number;       // mg/kg
    potassium: number;        // mg/kg
    ph: number;               // 0-14
    soil_temp: number;        // °C
    ambient_temp: number;     // °C
    ec: number;               // dS/m
  };
}

export interface SoilTelemetry {
  id?: string;
  sensor_id: string;
  pairing_code?: string;
  zone_name: string;
  nitrogen: number;       // mg/kg
  phosphorus: number;     // mg/kg
  potassium: number;      // mg/kg
  moisture: number;       // %
  ph: number;             // 0-14
  soil_temp: number;      // °C
  ambient_temp: number;   // °C
  ec: number;             // dS/m
  battery_level: number;  // %
  signal_strength: number;// dBm
  recorded_at: string;
}

export interface WeatherData {
  current: {
    temperature: number;
    feels_like: number;
    relative_humidity: number;
    precipitation_probability: number;
    precipitation_mm: number;
    wind_speed: number;
    wind_direction: number;
    uv_index: number;
    weather_code: number;
    condition_text: string;
    is_day: boolean;
  };
  daily: Array<{
    date: string;
    day_name: string;
    temp_max: number;
    temp_min: number;
    rain_probability: number;
    precipitation_sum: number;
    weather_code: number;
    condition_text: string;
  }>;
  hourly: Array<{
    time: string;
    temperature: number;
    rain_probability: number;
    humidity: number;
    weather_code: number;
  }>;
  location_name: string;
  latitude: number;
  longitude: number;
}

export interface IrrigationSchedule {
  id: string;
  zone_name: string;
  duration_minutes: number;
  target_moisture: number;
  status: 'Idle' | 'Active' | 'Scheduled' | 'Completed' | 'Skipped_Rain';
  automated: boolean;
  trigger_reason: string;
  water_litres_dispensed: number;
  water_litres_saved: number;
  scheduled_at: string;
  time_remaining_seconds?: number;
}

export interface FertilizerCalculation {
  crop_name: string;
  farm_size_acres: number;
  soil_n: number;
  soil_p: number;
  soil_k: number;
  target_n: number;
  target_p: number;
  target_k: number;
  deficits: {
    n_kg_per_acre: number;
    p_kg_per_acre: number;
    k_kg_per_acre: number;
  };
  bags_recommended: {
    urea_50kg_bags: number;
    dap_50kg_bags: number;
    mop_50kg_bags: number;
    zinc_kg: number;
    organic_manure_tonnes: number;
  };
  cost_estimate_inr: number;
  stages: Array<{
    stage_name_key: string;
    timing: string;
    urea_split_kg: number;
    dap_split_kg: number;
    mop_split_kg: number;
    note_key: string;
  }>;
}

export interface AnomalyAlert {
  id: string;
  type: 'MOISTURE_CRITICAL' | 'NPK_DEFICIT' | 'WEATHER_RAIN_DELAY' | 'PH_IMBALANCE' | 'HEAT_STRESS' | 'BATTERY_LOW';
  severity: 'info' | 'warning' | 'critical';
  title_key: string;
  message_key: string;
  params?: Record<string, string | number>;
  action_label_key?: string;
  action_type?: string;
  created_at: string;
  is_read: boolean;
}

export interface CropReference {
  id: string;
  name: string;
  hindi_name: string;
  optimal_n_range: [number, number]; // mg/kg
  optimal_p_range: [number, number];
  optimal_k_range: [number, number];
  optimal_moisture_range: [number, number]; // %
  optimal_ph_range: [number, number];
  duration_days: number;
  water_needs_mm: number;
  target_yield_quintals_per_acre: number;
  icon: string;
}
