import React from 'react';
import { 
  CloudSun, 
  MapPin, 
  RefreshCw, 
  Navigation, 
  Droplets, 
  Wind, 
  Sun, 
  CloudRain
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';
import { INDIAN_LOCATIONS } from '../../data/indianLocations';
import { WeatherForecastCard } from './WeatherForecastCard';
import { SmartWeatherAdvisory } from './SmartWeatherAdvisory';

export const WeatherDashboard: React.FC = () => {
  const { t } = useLanguage();
  const { 
    weather, 
    isLoadingWeather, 
    refreshWeather, 
    detectGPSLocation, 
    profile, 
    updateProfile 
  } = useFarm();

  const handleDistrictChange = async (districtName: string) => {
    const loc = INDIAN_LOCATIONS.find((l) => l.name === districtName);
    if (loc) {
      await updateProfile({ district: loc.name, state: loc.state, soil_type: loc.defaultSoil });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Location & Controls Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        
        {/* District Selector */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-agri-100 text-agri-800 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-agri-700" />
          </div>
          <div>
            <span className="block text-[11px] font-extrabold uppercase text-stone-400 tracking-wider">
              {t('select_district')}
            </span>
            <select
              value={profile.district}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className="font-extrabold text-stone-900 text-base sm:text-lg bg-transparent border-none outline-none cursor-pointer focus:ring-0 p-0"
            >
              {INDIAN_LOCATIONS.map((loc) => (
                <option key={loc.name} value={loc.name}>
                  {loc.name}, {loc.state}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Buttons: Auto-Detect GPS + Refresh */}
        <div className="flex items-center space-x-2">
          <button
            onClick={detectGPSLocation}
            disabled={isLoadingWeather}
            className="px-3.5 py-2 rounded-xl bg-agri-50 hover:bg-agri-100 text-agri-800 border border-agri-200 text-xs font-bold shadow-sm transition-all flex items-center space-x-1.5"
            title="Auto-Detect GPS"
          >
            <Navigation className="w-3.5 h-3.5 text-agri-700" />
            <span className="hidden sm:inline">{t('detect_location')}</span>
            <span className="sm:hidden">GPS</span>
          </button>

          <button
            onClick={refreshWeather}
            disabled={isLoadingWeather}
            className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-300 shadow-sm transition-all"
            title="Refresh Forecast"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingWeather ? 'animate-spin text-agri-600' : ''}`} />
          </button>
        </div>

      </div>

      {/* Smart Weather Advisory Engine */}
      <SmartWeatherAdvisory />

      {/* Hero: Current Weather Overview */}
      {weather && (
        <div className="bg-gradient-to-br from-sky-600 via-sky-700 to-blue-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-sky-900/15">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            
            {/* Left: Temperature & Main State */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sky-200 text-xs font-bold uppercase tracking-wider">
                <CloudSun className="w-4 h-4" />
                <span>{t('current_weather')}</span>
              </div>
              <div className="flex items-baseline space-x-3">
                <span className="text-5xl sm:text-6xl font-black tracking-tight">
                  {weather.current.temperature}°C
                </span>
                <span className="text-sm font-semibold text-sky-200">
                  {t('feels_like')} {weather.current.feels_like}°C
                </span>
              </div>
              <p className="text-lg font-bold text-sky-100 pt-1">
                {weather.current.condition_text}
              </p>
            </div>

            {/* Middle: 4 Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/15">
              
              {/* Rain Chance */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <CloudRain className="w-4 h-4 text-sky-200" />
                </div>
                <div>
                  <span className="block text-[10px] text-sky-200 font-bold uppercase">{t('rain_probability')}</span>
                  <span className="text-sm font-black text-white">{weather.current.precipitation_probability}%</span>
                </div>
              </div>

              {/* Relative Humidity */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Droplets className="w-4 h-4 text-sky-200" />
                </div>
                <div>
                  <span className="block text-[10px] text-sky-200 font-bold uppercase">{t('humidity')}</span>
                  <span className="text-sm font-black text-white">{weather.current.relative_humidity}%</span>
                </div>
              </div>

              {/* Wind Speed */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Wind className="w-4 h-4 text-sky-200" />
                </div>
                <div>
                  <span className="block text-[10px] text-sky-200 font-bold uppercase">{t('wind_speed')}</span>
                  <span className="text-sm font-black text-white">{weather.current.wind_speed} km/h</span>
                </div>
              </div>

              {/* UV Index */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Sun className="w-4 h-4 text-amber-300" />
                </div>
                <div>
                  <span className="block text-[10px] text-sky-200 font-bold uppercase">{t('uv_index')}</span>
                  <span className="text-sm font-black text-white">{weather.current.uv_index} / 11</span>
                </div>
              </div>

            </div>

            {/* Right: Agricultural Forecast Quick Take */}
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/15 space-y-2">
              <span className="block text-xs font-bold text-sky-200 uppercase tracking-wider">
                Tomorrow's Rainfall Outlook
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-black text-white">
                  {weather.daily[1]?.rain_probability ?? 0}%
                </span>
                <span className="text-xs text-sky-100 font-medium">
                  ({weather.daily[1]?.precipitation_sum ?? 0} mm expected)
                </span>
              </div>
              <p className="text-xs text-sky-100 leading-relaxed">
                {weather.daily[1]?.rain_probability >= 60 
                  ? '⚠️ High rain probability: Irrigation systems will automatically pause to prevent waterlogging.'
                  : '✅ Low rain probability: Follow scheduled precision drip irrigation cycles.'}
              </p>
            </div>

          </div>
        </div>
      )}

      {/* 24-Hour Hourly Forecast Slider */}
      {weather && weather.hourly && weather.hourly.length > 0 && (
        <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm">
          <h4 className="font-bold text-stone-900 text-sm mb-4 flex items-center space-x-2">
            <CloudSun className="w-4 h-4 text-agri-600" />
            <span>{t('hourly_forecast')}</span>
          </h4>
          <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-thin">
            {weather.hourly.slice(0, 18).map((hour, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-20 bg-stone-50 rounded-xl p-3 text-center border border-stone-200/80 flex flex-col justify-between items-center"
              >
                <span className="text-[11px] font-bold text-stone-500">{hour.time.split(' ')[0]} {hour.time.split(' ')[1]}</span>
                <span className="text-base font-extrabold text-stone-900 my-1">{hour.temperature}°</span>
                <div className="flex items-center space-x-1 text-[10px] font-bold text-sky-700">
                  <Droplets className="w-3 h-3 text-sky-500" />
                  <span>{hour.rain_probability}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7-Day Agronomic Forecast Cards */}
      {weather && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-extrabold text-stone-900 text-sm flex items-center space-x-2">
              <Sun className="w-4 h-4 text-amber-500" />
              <span>{t('seven_day_forecast')}</span>
            </h4>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {weather.daily.map((day, idx) => (
              <WeatherForecastCard
                key={day.date}
                dayName={day.day_name}
                date={day.date}
                tempMax={day.temp_max}
                tempMin={day.temp_min}
                rainProbability={day.rain_probability}
                precipitationSum={day.precipitation_sum}
                weatherCode={day.weather_code}
                conditionText={day.condition_text}
                isToday={idx === 0}
              />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
