# 🌱 AgroSense — Farmer-First Precision Agriculture Platform

AgroSense is an accessible, high-contrast, multi-lingual precision agriculture web application designed for farmers across India. It connects to IoT soil probes, fetches hyper-local Open-Meteo weather forecasts, provides automated irrigation valve scheduling, calculates precise NPK fertilizer dosages, and estimates crop yields.

---

## 🌟 Key Features

### 1. 🇮🇳 9-Language Localization & Kisan Vani Voice Assist
- Instant switching with native scripts:
  - **ಕನ್ನಡ (Kannada)**, **हिन्दी (Hindi)**, **தமிழ் (Tamil)**, **తెలుగు (Telugu)**, **मराठी (Marathi)**, **বাংলা (Bengali)**, **ગુજરાતી (Gujarati)**, **മലയാളം (Malayalam)**, **English**.
- **Kisan Vani Voice Assist**: Reads real-time telemetry summaries, field alerts, and weather advisories aloud in regional Indian accents using Web Speech Synthesis.
- Preferences automatically persisted to `localStorage` and synchronized with Supabase user profiles.

### 2. 📡 Live Telemetry & Soil Health Dashboard
- Radial gauges and status badges for:
  - **NPK Nutrients:** Nitrogen (N), Phosphorus (P), Potassium (K) in mg/kg.
  - **Soil Moisture:** Current % vs. optimal root-zone threshold for active crop.
  - **Soil pH:** Acidic / Neutral / Alkaline classification with correction recommendations.
  - **Soil & Ambient Temperature (°C).**
  - **Electrical Conductivity (EC / Salinity in dS/m).**
  - **Solar Battery & Probe Signal RSSI.**
- **24-Hour Historical Trend Graphs** using Recharts.
- **Live Anomaly Alerts** with 1-click action triggers ("Start Drip Valve", "Postpone Irrigation", "Apply Urea").

### 3. 🎮 Interactive Field Simulator vs. Live IoT Stream
- 1-Click field stress presets:
  - *Balanced Optimal*
  - *Drought Stress (Low Moisture)*
  - *Monsoon Waterlogging*
  - *Severe NPK Deficit*
  - *Heat Wave & High Salinity*
- Real-time parameter sliders to simulate dynamic agronomic conditions.

### 4. 🌤️ Hyper-Local Weather & Smart Advisory Engine
- Keyless, reliable Open-Meteo REST API integration based on GPS geolocation or an extensive Indian district database.
- 24-hour hourly trend slider and 7-day agronomic forecast cards.
- **Smart Predictive Rules Engine**:
  - Automatically recommends postponing scheduled irrigation if rain probability $\ge 60\%$.
  - Computes evapotranspiration (ET0) stress and morning drip cycle recommendations.
  - Alerts on elevated fungal disease risk when relative humidity $> 80\%$ and warm.

### 5. 💧 Automated Irrigation Controller
- Zone 1 (Main Crop Field) and Zone 2 (Drip Vegetable Patch) valve controls.
- Water savings tracker (Litres saved through skip-rain intelligence).
- Manual duration release timer (15, 30, 45, 60 minutes) with real-time countdown.

### 6. 🧪 Fertilizer Calculator (Krishi Poshan)
- Evaluates soil telemetry nutrient deficits against ICAR / SAU benchmarks for the active crop.
- Calculates required commercial fertilizer bags for the farmer's acreage:
  - **Urea (46% N)**, **DAP (18-46-0)**, **MOP / Potash (60% K)**, **Zinc Sulphate**, and **Organic Farmyard Manure (FYM)**.
- Step-by-step split application schedule (Basal at sowing, Tillering / Vegetative growth, Flowering / Grain filling).
- Estimated total input cost in INR (₹).

### 7. 📈 Crop Yield Predictor & Health Index
- Algorithmic composite score (0–100%) computed across moisture compliance, NPK balance, soil pH, weather stress, and soil salinity.
- Predicts estimated yield in **Quintals / Acre** against state averages.
- Actionable recommendations to boost yield by +15–20%.

### 8. ⚡ Supabase Auth & Schema
- Phone OTP & Email Magic Link authentication.
- Zero-configuration Demo Mode fallback for offline and local testing.
- Complete PostgreSQL schema with Row Level Security (RLS) and Realtime subscriptions in `supabase/schema.sql`.

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/your-org/agrosense.git
cd agrosense
npm install
```

### 2. Configure Environment (Optional)
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
*(If omitted, AgroSense will automatically run in rich offline-first Demo Mode).*

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## 🗄️ Supabase Database Setup

To link your live Supabase project:
1. Create a new project in the [Supabase Dashboard](https://app.supabase.com).
2. Go to the **SQL Editor** and execute the entire contents of [`supabase/schema.sql`](./supabase/schema.sql).
3. Copy your **Project URL** and **Anon Key** into your `.env` file:
   ```env
   VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```
4. Restart the development server.

---

## 🌾 Supported Crops
- **Sugarcane (गन्ना / ಕಬ್ಬು)**
- **Rice / Paddy (धान / ಭತ್ತ)**
- **Wheat (गेहूं / ಗೋಧಿ)**
- **Cotton (कपास / ಹತ್ತಿ)**
- **Tomato (टमाटर / ಟೊಮೇಟೊ)**
- **Maize / Corn (मक्का / ಮೆಕ್ಕೆಜೋಳ)**
- **Groundnut / Peanut (मूंगफली / ಕಡಲೆಕಾಯಿ)**
- **Chilli (मिर्च / ಮೆಣಸಿನಕಾಯಿ)**
- **Onion (प्याज / ಈರುಳ್ಳಿ)**
- **Potato (आलू / ಆಲೂಗಡ್ಡೆ)**

---

## 📄 License
MIT License. Built for Indian farmers with precision technology.
