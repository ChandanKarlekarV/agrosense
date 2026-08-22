-- =========================================================
-- AGROSENSE: Supabase PostgreSQL Database Schema
-- Precision Agriculture & IoT Soil Telemetry Platform
-- With Unique Multi-Sensor Kit Pairing Code Architecture
-- =========================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. FARMER PROFILES TABLE (Bound to Unique Sensor Pairing Code)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    farmer_name TEXT NOT NULL DEFAULT 'Kisan Mitra',
    phone TEXT,
    email TEXT,
    state TEXT NOT NULL DEFAULT 'Karnataka',
    district TEXT NOT NULL DEFAULT 'Mandya',
    village TEXT DEFAULT 'Shivalli',
    farm_size_acres NUMERIC(6, 2) NOT NULL DEFAULT 3.5,
    soil_type TEXT NOT NULL DEFAULT 'Red Sandy Loam',
    primary_crop TEXT NOT NULL DEFAULT 'Sugarcane',
    sowing_date DATE DEFAULT CURRENT_DATE - INTERVAL '45 days',
    irrigation_type TEXT NOT NULL DEFAULT 'Drip Irrigation',
    preferred_language TEXT NOT NULL DEFAULT 'kn',
    hardware_pairing_code TEXT NOT NULL DEFAULT 'AGRO-KA-8842', -- Unique kit pairing code
    is_demo BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. REGISTERED SOIL SENSORS TABLE (All sensors for a farm share the same pairing_code)
CREATE TABLE IF NOT EXISTS public.sensors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    pairing_code TEXT NOT NULL,                         -- Farmers' unique hardware code
    sensor_id TEXT NOT NULL,                            -- e.g. 'PROBE-01', 'PROBE-02'
    sensor_name TEXT NOT NULL DEFAULT 'Field Probe #1',
    zone_name TEXT NOT NULL DEFAULT 'Zone 1 - Main Field',
    depth_cm INTEGER DEFAULT 20,                       -- Root zone sensing depth
    status TEXT NOT NULL DEFAULT 'online',              -- 'online', 'syncing', 'offline'
    battery_level NUMERIC(5, 2) DEFAULT 92.0,
    signal_strength NUMERIC(4, 1) DEFAULT -68.0,
    last_ping TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pairing_code, sensor_id)
);

-- 4. SOIL TELEMETRY READINGS TABLE (IoT Telemetry bound to pairing_code & sensor_id)
CREATE TABLE IF NOT EXISTS public.soil_telemetry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    pairing_code TEXT NOT NULL,                         -- Ensures strict isolation
    sensor_id TEXT NOT NULL,                            -- Unique identifier for the specific probe
    zone_name TEXT NOT NULL DEFAULT 'Zone 1 - Main Field',
    nitrogen NUMERIC(6, 2) NOT NULL DEFAULT 42.0,       -- mg/kg (N)
    phosphorus NUMERIC(6, 2) NOT NULL DEFAULT 28.5,     -- mg/kg (P)
    potassium NUMERIC(6, 2) NOT NULL DEFAULT 165.0,     -- mg/kg (K)
    moisture NUMERIC(5, 2) NOT NULL DEFAULT 34.0,       -- percentage %
    ph NUMERIC(4, 2) NOT NULL DEFAULT 6.8,              -- 0 - 14 pH scale
    soil_temp NUMERIC(5, 2) NOT NULL DEFAULT 24.5,      -- Celsius (°C)
    ambient_temp NUMERIC(5, 2) NOT NULL DEFAULT 31.0,   -- Celsius (°C)
    ec NUMERIC(5, 2) NOT NULL DEFAULT 1.2,              -- Electrical Conductivity (dS/m)
    battery_level NUMERIC(5, 2) DEFAULT 88.0,           -- % Solar battery
    signal_strength NUMERIC(4, 1) DEFAULT -68.0,        -- dBm RSSI
    recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. IRRIGATION SCHEDULES & LOGS
CREATE TABLE IF NOT EXISTS public.irrigation_schedules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    zone_name TEXT NOT NULL DEFAULT 'Zone 1 - Main Field',
    duration_minutes INTEGER NOT NULL DEFAULT 30,
    target_moisture NUMERIC(5, 2) NOT NULL DEFAULT 55.0,
    status TEXT NOT NULL DEFAULT 'Scheduled',            -- 'Active', 'Completed', 'Scheduled', 'Skipped_Rain'
    automated BOOLEAN DEFAULT true,
    trigger_reason TEXT,
    water_litres_dispensed NUMERIC(8, 2) DEFAULT 0,
    water_litres_saved NUMERIC(8, 2) DEFAULT 0,
    scheduled_at TIMESTAMPTZ DEFAULT NOW(),
    executed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. FERTILIZER & NUTRIENT LOGS
CREATE TABLE IF NOT EXISTS public.fertilizer_recommendations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    crop_name TEXT NOT NULL,
    growth_stage TEXT NOT NULL DEFAULT 'Tillering / Vegetative',
    urea_kg NUMERIC(6, 2) DEFAULT 0,
    dap_kg NUMERIC(6, 2) DEFAULT 0,
    mop_kg NUMERIC(6, 2) DEFAULT 0,
    zinc_kg NUMERIC(6, 2) DEFAULT 0,
    organic_compost_kg NUMERIC(8, 2) DEFAULT 0,
    cost_estimate_inr NUMERIC(8, 2) DEFAULT 0,
    application_instructions TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. ANOMALY ALERTS & CROP ADVISORIES
CREATE TABLE IF NOT EXISTS public.crop_advisories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    alert_type TEXT NOT NULL,
    severity TEXT NOT NULL DEFAULT 'warning',
    title_key TEXT NOT NULL,
    message_key TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    is_read BOOLEAN DEFAULT false,
    resolved BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sensors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.soil_telemetry ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.irrigation_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fertilizer_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crop_advisories ENABLE ROW LEVEL SECURITY;

-- 9. CREATE STRICT ISOLATION POLICIES
CREATE POLICY "Users can view own profile" 
    ON public.profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
    ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" 
    ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Sensors can only be queried if bound to user or user's hardware_pairing_code
CREATE POLICY "Users can manage own sensors" 
    ON public.sensors FOR ALL 
    USING (
      auth.uid() = user_id OR 
      pairing_code = (SELECT hardware_pairing_code FROM public.profiles WHERE id = auth.uid())
    );

-- Telemetry strictly isolated by user ID and pairing code
CREATE POLICY "Users can view own telemetry" 
    ON public.soil_telemetry FOR ALL 
    USING (
      auth.uid() = user_id OR 
      pairing_code = (SELECT hardware_pairing_code FROM public.profiles WHERE id = auth.uid())
    );

CREATE POLICY "Users can manage own irrigation" 
    ON public.irrigation_schedules FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view fertilizer recommendations" 
    ON public.fertilizer_recommendations FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage advisories" 
    ON public.crop_advisories FOR ALL USING (auth.uid() = user_id);

-- 10. ENABLE REALTIME PUBLICATION
ALTER PUBLICATION supabase_realtime ADD TABLE public.sensors;
ALTER PUBLICATION supabase_realtime ADD TABLE public.soil_telemetry;
ALTER PUBLICATION supabase_realtime ADD TABLE public.irrigation_schedules;
ALTER PUBLICATION supabase_realtime ADD TABLE public.crop_advisories;

-- 11. INDEXES FOR PERFORMANCE & SECURE MATCHING
CREATE INDEX IF NOT EXISTS idx_profiles_pairing_code ON public.profiles(hardware_pairing_code);
CREATE INDEX IF NOT EXISTS idx_sensors_code ON public.sensors(pairing_code, sensor_id);
CREATE INDEX IF NOT EXISTS idx_telemetry_user_code_time ON public.soil_telemetry(pairing_code, user_id, recorded_at DESC);
