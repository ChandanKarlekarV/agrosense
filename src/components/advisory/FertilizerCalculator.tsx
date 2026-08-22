import React from 'react';
import { 
  FlaskConical, 
  Sparkles, 
  Package, 
  IndianRupee, 
  Calendar
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';

export const FertilizerCalculator: React.FC = () => {
  const { t } = useLanguage();
  const { fertilizerCalculation, profile, activeCrop } = useFarm();

  const { bags_recommended, deficits, cost_estimate_inr, stages } = fertilizerCalculation;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-900 to-agri-950 rounded-2xl p-6 text-white shadow-lg shadow-emerald-950/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-200 uppercase tracking-wider mb-1">
              <FlaskConical className="w-4 h-4" />
              <span>{t('tab_fertilizer')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">{t('fert_calc_title')}</h2>
            <p className="text-xs sm:text-sm text-emerald-100 mt-1 max-w-xl">
              {t('fert_calc_subtitle')}
            </p>
          </div>

          {/* Cost Estimate Pill */}
          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 flex items-center space-x-3 self-start md:self-auto">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center">
              <IndianRupee className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-emerald-200">{t('est_total_cost')}</span>
              <span className="text-xl font-black text-white">
                ₹{cost_estimate_inr.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Field & Crop Context Bar */}
      <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{activeCrop.icon}</span>
          <div>
            <span className="block text-[10px] uppercase font-extrabold text-stone-400">{t('selected_crop')}</span>
            <span className="font-extrabold text-stone-900 text-base">{activeCrop.name} ({activeCrop.hindi_name})</span>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div>
            <span className="block text-[10px] uppercase font-extrabold text-stone-400">{t('farm_acreage')}</span>
            <span className="font-extrabold text-stone-900 text-base">{profile.farm_size_acres} {t('acres')}</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase font-extrabold text-stone-400">{t('soil_type')}</span>
            <span className="font-extrabold text-stone-900 text-base">{profile.soil_type}</span>
          </div>
        </div>
      </div>

      {/* Nutrient Balance Breakdown */}
      <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm">
        <h3 className="text-sm font-extrabold text-stone-900 mb-4 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Soil Telemetry Deficit Analysis (mg/kg)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Nitrogen N */}
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-xs text-emerald-900">Nitrogen (N)</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                deficits.n_kg_per_acre > 0 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {deficits.n_kg_per_acre > 0 ? `-${deficits.n_kg_per_acre} Deficit` : 'Adequate'}
              </span>
            </div>
            <div className="space-y-1 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Current Soil Reading:</span>
                <span className="font-bold text-stone-900">{fertilizerCalculation.soil_n} mg/kg</span>
              </div>
              <div className="flex justify-between">
                <span>Target Requirement:</span>
                <span className="font-bold text-stone-900">{fertilizerCalculation.target_n} mg/kg</span>
              </div>
            </div>
          </div>

          {/* Phosphorus P */}
          <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-xs text-orange-900">Phosphorus (P)</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                deficits.p_kg_per_acre > 0 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {deficits.p_kg_per_acre > 0 ? `-${deficits.p_kg_per_acre} Deficit` : 'Adequate'}
              </span>
            </div>
            <div className="space-y-1 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Current Soil Reading:</span>
                <span className="font-bold text-stone-900">{fertilizerCalculation.soil_p} mg/kg</span>
              </div>
              <div className="flex justify-between">
                <span>Target Requirement:</span>
                <span className="font-bold text-stone-900">{fertilizerCalculation.target_p} mg/kg</span>
              </div>
            </div>
          </div>

          {/* Potassium K */}
          <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-xs text-purple-900">Potassium (K)</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                deficits.k_kg_per_acre > 0 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {deficits.k_kg_per_acre > 0 ? `-${deficits.k_kg_per_acre} Deficit` : 'Adequate'}
              </span>
            </div>
            <div className="space-y-1 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Current Soil Reading:</span>
                <span className="font-bold text-stone-900">{fertilizerCalculation.soil_k} mg/kg</span>
              </div>
              <div className="flex justify-between">
                <span>Target Requirement:</span>
                <span className="font-bold text-stone-900">{fertilizerCalculation.target_k} mg/kg</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Required Commercial Fertilizer Bags */}
      <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm">
        <h3 className="text-sm font-extrabold text-stone-900 mb-4 flex items-center space-x-2">
          <Package className="w-4 h-4 text-emerald-600" />
          <span>{t('recommended_bags', { acres: profile.farm_size_acres })}</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          
          {/* Urea Bag */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-center flex flex-col justify-between">
            <span className="text-[10px] font-extrabold uppercase text-stone-400">{t('urea_bag')}</span>
            <div className="my-2">
              <span className="text-2xl sm:text-3xl font-black text-stone-900">{bags_recommended.urea_50kg_bags}</span>
              <span className="block text-[11px] font-bold text-stone-500">{t('bags_50kg')}</span>
            </div>
            <span className="text-[10px] font-semibold text-emerald-700">₹266 / bag</span>
          </div>

          {/* DAP Bag */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-center flex flex-col justify-between">
            <span className="text-[10px] font-extrabold uppercase text-stone-400">{t('dap_bag')}</span>
            <div className="my-2">
              <span className="text-2xl sm:text-3xl font-black text-stone-900">{bags_recommended.dap_50kg_bags}</span>
              <span className="block text-[11px] font-bold text-stone-500">{t('bags_50kg')}</span>
            </div>
            <span className="text-[10px] font-semibold text-emerald-700">₹1,350 / bag</span>
          </div>

          {/* MOP Bag */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-center flex flex-col justify-between">
            <span className="text-[10px] font-extrabold uppercase text-stone-400">{t('mop_bag')}</span>
            <div className="my-2">
              <span className="text-2xl sm:text-3xl font-black text-stone-900">{bags_recommended.mop_50kg_bags}</span>
              <span className="block text-[11px] font-bold text-stone-500">{t('bags_50kg')}</span>
            </div>
            <span className="text-[10px] font-semibold text-emerald-700">₹1,700 / bag</span>
          </div>

          {/* Zinc Sulphate */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-center flex flex-col justify-between">
            <span className="text-[10px] font-extrabold uppercase text-stone-400">{t('zinc_sulphate')}</span>
            <div className="my-2">
              <span className="text-2xl sm:text-3xl font-black text-stone-900">{bags_recommended.zinc_kg}</span>
              <span className="block text-[11px] font-bold text-stone-500">kg</span>
            </div>
            <span className="text-[10px] font-semibold text-emerald-700">₹80 / kg</span>
          </div>

          {/* Organic Compost */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-center flex flex-col justify-between">
            <span className="text-[10px] font-extrabold uppercase text-stone-400">{t('organic_compost')}</span>
            <div className="my-2">
              <span className="text-2xl sm:text-3xl font-black text-stone-900">{bags_recommended.organic_manure_tonnes}</span>
              <span className="block text-[11px] font-bold text-stone-500">{t('tonnes')}</span>
            </div>
            <span className="text-[10px] font-semibold text-emerald-700">FYM / Green Manure</span>
          </div>

        </div>
      </div>

      {/* Stage-Wise Application Split Schedule */}
      <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm">
        <h3 className="text-sm font-extrabold text-stone-900 mb-4 flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-emerald-600" />
          <span>{t('split_schedule')}</span>
        </h3>

        <div className="space-y-3">
          {stages.map((stage, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-stone-200 bg-stone-50/70 flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-sm text-stone-900">{t(stage.stage_name_key)}</span>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                    {stage.timing}
                  </span>
                </div>
                <p className="text-xs text-stone-600">{t(stage.note_key)}</p>
              </div>

              {/* Quantities in this split */}
              <div className="flex items-center space-x-3 text-xs font-bold text-stone-700 bg-white p-2.5 rounded-lg border border-stone-200 flex-shrink-0 self-start md:self-auto">
                {stage.urea_split_kg > 0 && <span>Urea: {stage.urea_split_kg} kg</span>}
                {stage.dap_split_kg > 0 && <span>DAP: {stage.dap_split_kg} kg</span>}
                {stage.mop_split_kg > 0 && <span>MOP: {stage.mop_split_kg} kg</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
