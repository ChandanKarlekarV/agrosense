import React, { useState } from 'react';
import { X, User, CheckCircle2, Save } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';
import { INDIAN_CROPS } from '../../data/indianCrops';
import { INDIAN_LOCATIONS } from '../../data/indianLocations';
import { SUPPORTED_LANGUAGES } from '../../i18n/translations';
import { LanguageCode } from '../../types/database';

export const ProfileModal: React.FC = () => {
  const { t, setLanguage } = useLanguage();
  const { isProfileModalOpen, setIsProfileModalOpen, profile, updateProfile, refreshWeather } = useFarm();

  const [formData, setFormData] = useState({
    farmer_name: profile.farmer_name,
    phone: profile.phone || '',
    email: profile.email || '',
    state: profile.state,
    district: profile.district,
    village: profile.village || '',
    farm_size_acres: profile.farm_size_acres,
    soil_type: profile.soil_type,
    primary_crop: profile.primary_crop,
    sowing_date: profile.sowing_date,
    irrigation_type: profile.irrigation_type,
    preferred_language: profile.preferred_language,
  });

  const [showSavedToast, setShowSavedToast] = useState(false);

  if (!isProfileModalOpen) return null;

  const handleDistrictChange = (distName: string) => {
    const loc = INDIAN_LOCATIONS.find((l) => l.name === distName);
    if (loc) {
      setFormData((prev) => ({
        ...prev,
        district: loc.name,
        state: loc.state,
        soil_type: loc.defaultSoil,
      }));
    } else {
      setFormData((prev) => ({ ...prev, district: distName }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile(formData);
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
      setIsProfileModalOpen(false);
      refreshWeather();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-900/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-6">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-agri-800 to-agri-950 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <User className="w-5 h-5 text-agri-300" />
            </div>
            <div>
              <h3 className="text-lg font-bold">{t('farmer_profile')}</h3>
              <p className="text-xs text-agri-200">Manage your farm parameters & precision telemetry thresholds</p>
            </div>
          </div>
          <button
            onClick={() => setIsProfileModalOpen(false)}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {showSavedToast && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-800 text-sm font-bold flex items-center space-x-2 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{t('saved_successfully')}</span>
            </div>
          )}

          {/* Section 1: Farmer Info */}
          <div>
            <h4 className="text-xs font-extrabold uppercase text-stone-400 tracking-wider mb-3">1. Personal & Contact Details</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('farmer_name')}</label>
                <input
                  type="text"
                  required
                  value={formData.farmer_name}
                  onChange={(e) => setFormData({ ...formData, farmer_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('phone_number')}</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Location & Land Details */}
          <div className="pt-3 border-t border-stone-100">
            <h4 className="text-xs font-extrabold uppercase text-stone-400 tracking-wider mb-3">2. Location & Farm Size</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('district')}</label>
                <select
                  value={formData.district}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none bg-white"
                >
                  {INDIAN_LOCATIONS.map((loc) => (
                    <option key={loc.name} value={loc.name}>
                      {loc.name} ({loc.state})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('state')}</label>
                <input
                  type="text"
                  readOnly
                  value={formData.state}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-100 text-stone-700 text-sm font-semibold outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('village')}</label>
                <input
                  type="text"
                  value={formData.village}
                  onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                  placeholder="Village / Post"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('farm_acreage')} ({t('acres')})</label>
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  max="100"
                  required
                  value={formData.farm_size_acres}
                  onChange={(e) => setFormData({ ...formData, farm_size_acres: parseFloat(e.target.value) || 1 })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('soil_type')}</label>
                <select
                  value={formData.soil_type}
                  onChange={(e) => setFormData({ ...formData, soil_type: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none bg-white"
                >
                  <option value="Red Sandy Loam">Red Sandy Loam (ಕೆಂಪು ಮರಳು ಮಣ್ಣು)</option>
                  <option value="Black Cotton Soil">Black Cotton Soil (ಕಪ್ಪು ಮಣ್ಣು / काली मिट्टी)</option>
                  <option value="Alluvial Loam">Alluvial Loam (ಮೆಕ್ಕಲು ಮಣ್ಣು / जलोढ़ मिट्टी)</option>
                  <option value="Laterite Clay">Laterite Soil (ಲ್ಯಾಟರೈಟ್ ಮಣ್ಣು)</option>
                  <option value="Clay Loam">Clay Loam (ಜೇಡಿ ಮಣ್ಣು)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Active Crop & Agronomic Setup */}
          <div className="pt-3 border-t border-stone-100">
            <h4 className="text-xs font-extrabold uppercase text-stone-400 tracking-wider mb-3">3. Primary Crop & Irrigation</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('selected_crop')}</label>
                <select
                  value={formData.primary_crop}
                  onChange={(e) => setFormData({ ...formData, primary_crop: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none bg-white"
                >
                  {INDIAN_CROPS.map((crop) => (
                    <option key={crop.id} value={crop.name}>
                      {crop.icon} {crop.name} ({crop.hindi_name})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('sowing_date')}</label>
                <input
                  type="date"
                  value={formData.sowing_date}
                  onChange={(e) => setFormData({ ...formData, sowing_date: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">{t('irrigation_method')}</label>
                <select
                  value={formData.irrigation_type}
                  onChange={(e) => setFormData({ ...formData, irrigation_type: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none bg-white"
                >
                  <option value="Drip Irrigation">Drip Irrigation (ಹನಿ ನೀರಾವರಿ)</option>
                  <option value="Sprinkler System">Sprinkler System (ತುಂತುರು ನೀರಾವರಿ)</option>
                  <option value="Flood / Furrow">Flood / Furrow (ಕಾಲುವೆ ನೀರಾವರಿ)</option>
                  <option value="Rainfed">Rainfed (ಮಳೆ ಆಶ್ರಿತ)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 4: Preferred Language */}
          <div className="pt-3 border-t border-stone-100">
            <label className="block text-xs font-bold text-stone-700 mb-1">{t('select_language')}</label>
            <select
              value={formData.preferred_language}
              onChange={(e) => {
                const newLang = e.target.value as LanguageCode;
                setFormData({ ...formData, preferred_language: newLang });
                setLanguage(newLang);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:ring-2 focus:ring-agri-500 text-sm font-semibold outline-none bg-white"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} ({lang.name})
                </option>
              ))}
            </select>
          </div>

          {/* Footer Submit Button */}
          <div className="pt-4 border-t border-stone-200 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsProfileModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-bold text-sm hover:bg-stone-100 transition-colors"
            >
              {t('close')}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-agri-700 hover:bg-agri-800 text-white font-bold text-sm shadow-md shadow-agri-700/20 transition-all flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>{t('save_profile')}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
