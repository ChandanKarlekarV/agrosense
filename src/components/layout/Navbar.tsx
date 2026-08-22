import React, { useState } from 'react';
import { 
  Sprout, 
  Globe, 
  Volume2, 
  VolumeX, 
  Radio, 
  Sliders, 
  User, 
  ChevronDown,
  Cpu,
  Database
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../../i18n/translations';
import { useFarm } from '../../context/FarmContext';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t, speak, isSpeaking, stopSpeaking } = useLanguage();
  const { 
    profile, 
    isSimulationMode, 
    setIsSimulationMode, 
    setIsProfileModalOpen, 
    setIsPairingModalOpen,
    setIsAuthModalOpen,
    pairingCode,
    unreadAlertsCount,
    telemetry,
    activeCrop,
    isSupabaseLive
  } = useFarm();

  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const handleVoiceAssist = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      const summaryText = `${t('app_name')}. ${t('farmer_name')}: ${profile.farmer_name}. ${t('selected_crop')}: ${activeCrop.name}. Sensor Kit: ${pairingCode}. ${t('moisture')}: ${Math.round(telemetry.moisture)}%. ${t('nitrogen')}: ${Math.round(telemetry.nitrogen)} mg/kg. ${t('soil_ph')}: ${telemetry.ph}. ${unreadAlertsCount > 0 ? t('anomaly_alerts') + ': ' + unreadAlertsCount : t('status_good')}.`;
      speak(summaryText);
    }
  };

  const currentLang = SUPPORTED_LANGUAGES.find(l => l.code === language) || SUPPORTED_LANGUAGES[0];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-agri-600 to-agri-800 flex items-center justify-center text-white shadow-md shadow-agri-700/20">
              <Sprout className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-agri-950">
                  {t('app_name')}
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-agri-100 text-agri-800 border border-agri-200">
                  {activeCrop.icon} {activeCrop.name}
                </span>
              </div>
              <p className="hidden md:block text-xs font-medium text-stone-500">
                {t('tagline')} • {profile.district}, {profile.state}
              </p>
            </div>
          </div>

          {/* Controls & Actions */}
          <div className="flex items-center space-x-1.5 sm:space-x-2.5">
            
            {/* Supabase Status Indicator */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className={`hidden sm:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                isSupabaseLive
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                  : 'bg-stone-100 text-stone-600 border-stone-300 hover:bg-stone-200'
              }`}
              title={isSupabaseLive ? 'Supabase Database Connected' : 'Running in Offline / Demo Mode. Click to connect.'}
            >
              <Database className={`w-3.5 h-3.5 ${isSupabaseLive ? 'text-emerald-600' : 'text-stone-500'}`} />
              <span>{isSupabaseLive ? 'Supabase' : 'Offline'}</span>
              <span className={`w-1.5 h-1.5 rounded-full ${isSupabaseLive ? 'bg-emerald-500 animate-pulse' : 'bg-stone-400'}`} />
            </button>

            {/* Sensor Kit Code Quick Button */}
            <button
              onClick={() => setIsPairingModalOpen(true)}
              className="hidden lg:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 text-xs font-bold shadow-sm transition-all"
              title="Sensor Kit Pairing Hub"
            >
              <Cpu className="w-3.5 h-3.5 text-teal-700" />
              <span>Kit: <span className="font-mono text-teal-950 font-black">{pairingCode}</span></span>
            </button>

            {/* Live Hardware vs Simulator Mode Switch */}
            <button
              onClick={() => setIsSimulationMode(!isSimulationMode)}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all shadow-sm ${
                isSimulationMode 
                  ? 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200' 
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100'
              }`}
              title={isSimulationMode ? 'Switch to Live IoT Probe' : 'Switch to Interactive Simulator'}
            >
              {isSimulationMode ? (
                <>
                  <Sliders className="w-4 h-4 text-amber-600 animate-pulse" />
                  <span className="hidden sm:inline">{t('simulator_mode')}</span>
                  <span className="sm:hidden">Sim</span>
                </>
              ) : (
                <>
                  <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
                  <span className="hidden sm:inline">{t('live_hardware')}</span>
                  <span className="sm:hidden">IoT</span>
                </>
              )}
            </button>

            {/* Voice Assistant ("Kisan Vani") Button */}
            <button
              onClick={handleVoiceAssist}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all shadow-sm ${
                isSpeaking
                  ? 'bg-red-500 text-white animate-bounce shadow-red-500/30'
                  : 'bg-agri-50 text-agri-800 border border-agri-300 hover:bg-agri-100'
              }`}
              title={isSpeaking ? t('voice_stopped') : t('voice_assist')}
              aria-label="Voice Assist"
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span className="hidden md:inline">{t('voice_stopped')}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-agri-700" />
                  <span className="hidden md:inline">{t('voice_assist')}</span>
                </>
              )}
            </button>

            {/* Sticky Language Selector Dropdown with Native Scripts */}
            <div className="relative">
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center space-x-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 text-xs sm:text-sm font-semibold shadow-sm transition-all"
                aria-label="Select Language"
                aria-expanded={isLangDropdownOpen}
              >
                <Globe className="w-4 h-4 text-agri-700" />
                <span className="font-bold text-agri-900">{currentLang.nativeName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-500" />
              </button>

              {isLangDropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsLangDropdownOpen(false)} 
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-stone-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-3 py-1.5 text-xs font-bold text-stone-500 uppercase tracking-wider border-b border-stone-100">
                      {t('select_language')}
                    </div>
                    <div className="max-h-72 overflow-y-auto py-1">
                      {SUPPORTED_LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code);
                            setIsLangDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2 text-left text-sm transition-colors ${
                            language === lang.code
                              ? 'bg-agri-50 text-agri-900 font-bold'
                              : 'text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          <span className="text-base font-semibold">{lang.nativeName}</span>
                          <span className="text-xs text-stone-400 font-medium">({lang.name})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Farm Profile Modal Trigger */}
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-stone-900 text-white hover:bg-stone-800 text-xs sm:text-sm font-semibold shadow-sm transition-all"
              title="Edit Farm Profile"
            >
              <User className="w-4 h-4 text-agri-300" />
              <span className="hidden lg:inline">{profile.farmer_name.split(' ')[0]}</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
