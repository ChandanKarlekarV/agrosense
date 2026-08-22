import React, { useEffect } from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  Award, 
  ArrowUpRight, 
  Droplets, 
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';

export const CropYieldPredictor: React.FC = () => {
  const { t } = useLanguage();
  const { yieldScore, predictedYieldQPerAcre, activeCrop, profile, telemetry } = useFarm();

  useEffect(() => {
    if (yieldScore >= 85) {
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.7 },
        });
      } catch (e) {
        // Safe canvas-confetti fallback
      }
    }
  }, [yieldScore]);

  // Factor breakdown scores (0-100%)
  const moistureCompliance = (() => {
    const [min, max] = activeCrop.optimal_moisture_range;
    if (telemetry.moisture >= min && telemetry.moisture <= max) return 96;
    if (telemetry.moisture < min) return Math.max(30, 96 - (min - telemetry.moisture) * 4);
    return Math.max(40, 96 - (telemetry.moisture - max) * 3);
  })();

  const npkCompliance = (() => {
    const avgN = (activeCrop.optimal_n_range[0] + activeCrop.optimal_n_range[1]) / 2;
    const avgP = (activeCrop.optimal_p_range[0] + activeCrop.optimal_p_range[1]) / 2;
    const avgK = (activeCrop.optimal_k_range[0] + activeCrop.optimal_k_range[1]) / 2;
    const score = ((telemetry.nitrogen / avgN + telemetry.phosphorus / avgP + telemetry.potassium / avgK) / 3) * 100;
    return Math.min(98, Math.max(25, Math.round(score)));
  })();

  const phSuitability = (() => {
    const [min, max] = activeCrop.optimal_ph_range;
    if (telemetry.ph >= min && telemetry.ph <= max) return 98;
    return Math.max(40, 98 - Math.abs(telemetry.ph - (min + max) / 2) * 35);
  })();

  const weatherStressScore = telemetry.ambient_temp > 38 ? 65 : telemetry.ambient_temp > 34 ? 80 : 92;

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-700 via-amber-800 to-earth-950 rounded-2xl p-6 text-white shadow-lg shadow-amber-950/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-200 uppercase tracking-wider mb-1">
              <TrendingUp className="w-4 h-4" />
              <span>{t('tab_yield')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">{t('yield_title')}</h2>
            <p className="text-xs sm:text-sm text-amber-100 mt-1 max-w-xl">
              {t('yield_subtitle')}
            </p>
          </div>

          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 flex items-center space-x-3 self-start md:self-auto">
            <Award className="w-8 h-8 text-amber-300" />
            <div>
              <span className="block text-[10px] uppercase font-bold text-amber-200">{t('yield_health_score')}</span>
              <span className="text-2xl font-black text-white">{yieldScore}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Yield Projection Hero Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          
          {/* Left: Big Radial Gauge & Yield Estimates */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-xs font-extrabold uppercase text-stone-400 tracking-wider mb-1">
              {activeCrop.name} Yield Projection ({profile.farm_size_acres} Acres)
            </span>
            <div className="flex items-baseline space-x-3 my-2">
              <span className="text-5xl sm:text-6xl font-black text-stone-900 tracking-tight">
                {predictedYieldQPerAcre}
              </span>
              <span className="text-lg font-extrabold text-stone-500">
                {t('quintals_per_acre')}
              </span>
            </div>

            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 mt-1">
              <ArrowUpRight className="w-4 h-4 text-emerald-600" />
              <span>
                Total Field Output: {Math.round(predictedYieldQPerAcre * profile.farm_size_acres)} Quintals
              </span>
            </div>

            <p className="text-xs text-stone-400 font-semibold mt-3">
              {t('regional_avg', { avg: Math.round(activeCrop.target_yield_quintals_per_acre * 0.75) })}
            </p>
          </div>

          {/* Right: 4 Agronomic Factor Contribution Bars */}
          <div className="space-y-3.5 bg-stone-50 p-5 rounded-2xl border border-stone-200/80">
            <span className="block text-xs font-extrabold uppercase text-stone-500 tracking-wider mb-1">
              Field Compliance Factors:
            </span>

            {/* Factor 1: Moisture */}
            <div>
              <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                <span>{t('factor_soil_moisture')}</span>
                <span className="text-blue-700 font-extrabold">{Math.round(moistureCompliance)}%</span>
              </div>
              <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-700" 
                  style={{ width: `${moistureCompliance}%` }} 
                />
              </div>
            </div>

            {/* Factor 2: NPK */}
            <div>
              <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                <span>{t('factor_npk')}</span>
                <span className="text-emerald-700 font-extrabold">{npkCompliance}%</span>
              </div>
              <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-600 h-full rounded-full transition-all duration-700" 
                  style={{ width: `${npkCompliance}%` }} 
                />
              </div>
            </div>

            {/* Factor 3: pH */}
            <div>
              <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                <span>{t('factor_ph')}</span>
                <span className="text-indigo-700 font-extrabold">{Math.round(phSuitability)}%</span>
              </div>
              <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-700" 
                  style={{ width: `${phSuitability}%` }} 
                />
              </div>
            </div>

            {/* Factor 4: Weather Stress */}
            <div>
              <div className="flex justify-between text-xs font-bold text-stone-700 mb-1">
                <span>{t('factor_weather')}</span>
                <span className="text-amber-700 font-extrabold">{weatherStressScore}%</span>
              </div>
              <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-600 h-full rounded-full transition-all duration-700" 
                  style={{ width: `${weatherStressScore}%` }} 
                />
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Actionable Boost Tips */}
      <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm">
        <h3 className="text-sm font-extrabold text-stone-900 mb-4 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>{t('yield_boost_tips')}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 flex items-start space-x-3">
            <Droplets className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-xs text-blue-950 block mb-1">Morning Drip Strategy</span>
              <p className="text-xs text-blue-900 leading-relaxed">{t('tip_moisture')}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200 flex items-start space-x-3">
            <Zap className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-xs text-purple-950 block mb-1">Potash Fortification</span>
              <p className="text-xs text-purple-900 leading-relaxed">{t('tip_potassium')}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start space-x-3">
            <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-xs text-emerald-950 block mb-1">Organic Conditioning</span>
              <p className="text-xs text-emerald-900 leading-relaxed">{t('tip_organic')}</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
