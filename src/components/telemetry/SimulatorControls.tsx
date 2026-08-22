import React from 'react';
import { Sliders, Sparkles, Droplets, Sun, Flame, RotateCcw, Radio } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';

export const SimulatorControls: React.FC = () => {
  const { t } = useLanguage();
  const { 
    isSimulationMode, 
    setIsSimulationMode, 
    applyPreset, 
    telemetry, 
    updateTelemetryParam 
  } = useFarm();

  if (!isSimulationMode) return null;

  return (
    <div className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent rounded-2xl p-5 border border-amber-300 shadow-sm animate-in fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
            <Sliders className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <h4 className="font-extrabold text-stone-900 text-sm">{t('sim_controls')}</h4>
            <p className="text-xs text-stone-600">Simulate field conditions and test precision automated triggers</p>
          </div>
        </div>

        <button
          onClick={() => setIsSimulationMode(false)}
          className="self-start sm:self-auto px-3 py-1.5 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-xs font-bold text-stone-700 shadow-sm transition-all flex items-center space-x-1.5"
        >
          <Radio className="w-3.5 h-3.5 text-emerald-600" />
          <span>Switch to Live Hardware</span>
        </button>
      </div>

      {/* Preset Action Buttons */}
      <div className="mb-5">
        <span className="block text-[11px] font-extrabold uppercase text-stone-400 tracking-wider mb-2">
          1-Click Field Scenarios:
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <button
            onClick={() => applyPreset('optimal')}
            className="px-3 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold shadow-sm transition-all text-left flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span className="truncate">{t('preset_optimal')}</span>
          </button>

          <button
            onClick={() => applyPreset('drought')}
            className="px-3 py-2 rounded-xl bg-white hover:bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold shadow-sm transition-all text-left flex items-center space-x-1.5"
          >
            <Sun className="w-3.5 h-3.5 text-amber-600" />
            <span className="truncate">{t('preset_drought')}</span>
          </button>

          <button
            onClick={() => applyPreset('waterlog')}
            className="px-3 py-2 rounded-xl bg-white hover:bg-blue-50 text-blue-900 border border-blue-200 text-xs font-bold shadow-sm transition-all text-left flex items-center space-x-1.5"
          >
            <Droplets className="w-3.5 h-3.5 text-blue-600" />
            <span className="truncate">{t('preset_waterlog')}</span>
          </button>

          <button
            onClick={() => applyPreset('npk_low')}
            className="px-3 py-2 rounded-xl bg-white hover:bg-rose-50 text-rose-900 border border-rose-200 text-xs font-bold shadow-sm transition-all text-left flex items-center space-x-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5 text-rose-600" />
            <span className="truncate">{t('preset_npk_low')}</span>
          </button>

          <button
            onClick={() => applyPreset('heat')}
            className="px-3 py-2 rounded-xl bg-white hover:bg-red-50 text-red-900 border border-red-200 text-xs font-bold shadow-sm transition-all text-left flex items-center space-x-1.5"
          >
            <Flame className="w-3.5 h-3.5 text-red-600" />
            <span className="truncate">{t('preset_heat')}</span>
          </button>
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-white/80 p-4 rounded-xl border border-stone-200">
        
        {/* Moisture Slider */}
        <div>
          <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
            <span>{t('moisture')}</span>
            <span className="text-blue-600 font-extrabold">{telemetry.moisture}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="90"
            value={telemetry.moisture}
            onChange={(e) => updateTelemetryParam('moisture', parseFloat(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </div>

        {/* Nitrogen Slider */}
        <div>
          <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
            <span>Nitrogen (N)</span>
            <span className="text-emerald-600 font-extrabold">{telemetry.nitrogen} mg/kg</span>
          </div>
          <input
            type="range"
            min="10"
            max="95"
            value={telemetry.nitrogen}
            onChange={(e) => updateTelemetryParam('nitrogen', parseFloat(e.target.value))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
        </div>

        {/* Phosphorus Slider */}
        <div>
          <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
            <span>Phosphorus (P)</span>
            <span className="text-orange-600 font-extrabold">{telemetry.phosphorus} mg/kg</span>
          </div>
          <input
            type="range"
            min="5"
            max="70"
            value={telemetry.phosphorus}
            onChange={(e) => updateTelemetryParam('phosphorus', parseFloat(e.target.value))}
            className="w-full accent-orange-600 cursor-pointer"
          />
        </div>

        {/* Potassium Slider */}
        <div>
          <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
            <span>Potassium (K)</span>
            <span className="text-purple-600 font-extrabold">{telemetry.potassium} mg/kg</span>
          </div>
          <input
            type="range"
            min="50"
            max="280"
            value={telemetry.potassium}
            onChange={(e) => updateTelemetryParam('potassium', parseFloat(e.target.value))}
            className="w-full accent-purple-600 cursor-pointer"
          />
        </div>

        {/* Soil pH Slider */}
        <div>
          <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
            <span>{t('soil_ph')}</span>
            <span className="text-indigo-600 font-extrabold">{telemetry.ph}</span>
          </div>
          <input
            type="range"
            min="4.5"
            max="9.0"
            step="0.1"
            value={telemetry.ph}
            onChange={(e) => updateTelemetryParam('ph', parseFloat(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>

        {/* Ambient Temp Slider */}
        <div>
          <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
            <span>{t('ambient_temp')}</span>
            <span className="text-amber-600 font-extrabold">{telemetry.ambient_temp}°C</span>
          </div>
          <input
            type="range"
            min="15"
            max="45"
            value={telemetry.ambient_temp}
            onChange={(e) => updateTelemetryParam('ambient_temp', parseFloat(e.target.value))}
            className="w-full accent-amber-600 cursor-pointer"
          />
        </div>

        {/* Soil Temp Slider */}
        <div>
          <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
            <span>{t('soil_temp')}</span>
            <span className="text-orange-700 font-extrabold">{telemetry.soil_temp}°C</span>
          </div>
          <input
            type="range"
            min="15"
            max="38"
            value={telemetry.soil_temp}
            onChange={(e) => updateTelemetryParam('soil_temp', parseFloat(e.target.value))}
            className="w-full accent-orange-700 cursor-pointer"
          />
        </div>

        {/* EC Salinity Slider */}
        <div>
          <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
            <span>{t('ec_salinity')}</span>
            <span className="text-teal-600 font-extrabold">{telemetry.ec} dS/m</span>
          </div>
          <input
            type="range"
            min="0.4"
            max="3.5"
            step="0.1"
            value={telemetry.ec}
            onChange={(e) => updateTelemetryParam('ec', parseFloat(e.target.value))}
            className="w-full accent-teal-600 cursor-pointer"
          />
        </div>

      </div>

    </div>
  );
};
