import React from 'react';
import { 
  Sun, 
  CloudSun, 
  Cloud, 
  CloudFog, 
  CloudDrizzle, 
  CloudRain, 
  CloudLightning,
  Droplets
} from 'lucide-react';

interface WeatherForecastCardProps {
  dayName: string;
  date: string;
  tempMax: number;
  tempMin: number;
  rainProbability: number;
  precipitationSum?: number;
  weatherCode: number;
  conditionText: string;
  isToday?: boolean;
}

export const WeatherForecastCard: React.FC<WeatherForecastCardProps> = ({
  dayName,
  date,
  tempMax,
  tempMin,
  rainProbability,
  weatherCode,
  conditionText,
  isToday,
}) => {
  const getWeatherIcon = (code: number) => {
    switch (code) {
      case 0:
        return <Sun className="w-8 h-8 text-amber-500" />;
      case 1:
      case 2:
        return <CloudSun className="w-8 h-8 text-amber-500" />;
      case 3:
        return <Cloud className="w-8 h-8 text-stone-500" />;
      case 45:
      case 48:
        return <CloudFog className="w-8 h-8 text-stone-400" />;
      case 51:
      case 53:
      case 55:
        return <CloudDrizzle className="w-8 h-8 text-sky-500" />;
      case 61:
      case 63:
      case 65:
      case 80:
      case 81:
      case 82:
        return <CloudRain className="w-8 h-8 text-blue-600" />;
      case 95:
      case 96:
      case 99:
        return <CloudLightning className="w-8 h-8 text-purple-600" />;
      default:
        return <Sun className="w-8 h-8 text-amber-500" />;
    }
  };

  return (
    <div className={`p-4 rounded-2xl border transition-all flex flex-col justify-between items-center text-center ${
      isToday 
        ? 'bg-agri-50/90 border-agri-300 shadow-md ring-2 ring-agri-500/20' 
        : 'bg-white border-stone-200 shadow-sm hover:shadow-md'
    }`}>
      
      {/* Day Name & Date */}
      <div>
        <span className={`block font-extrabold text-sm ${isToday ? 'text-agri-950' : 'text-stone-800'}`}>
          {dayName}
        </span>
        <span className="block text-[11px] font-medium text-stone-400">
          {new Date(date).toLocaleDateString([], { month: 'short', day: 'numeric' })}
        </span>
      </div>

      {/* Weather Icon */}
      <div className="my-3 flex items-center justify-center">
        {getWeatherIcon(weatherCode)}
      </div>

      {/* Temperature Max / Min */}
      <div>
        <div className="flex items-center justify-center space-x-1.5 font-extrabold text-stone-900">
          <span className="text-base sm:text-lg">{tempMax}°</span>
          <span className="text-xs text-stone-400 font-bold">/ {tempMin}°</span>
        </div>
        <span className="block text-[10px] font-bold text-stone-500 mt-0.5 truncate max-w-[90px]">
          {conditionText}
        </span>
      </div>

      {/* Rain Probability Pill */}
      <div className={`mt-3 px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center space-x-1 ${
        rainProbability >= 60
          ? 'bg-blue-100 text-blue-800 border border-blue-200'
          : rainProbability >= 30
          ? 'bg-sky-50 text-sky-700'
          : 'bg-stone-100 text-stone-500'
      }`}>
        <Droplets className="w-3 h-3 text-blue-500" />
        <span>{rainProbability}%</span>
      </div>

    </div>
  );
};
