import React, { useState } from 'react';
import { 
  Sprout, 
  CloudSun, 
  Droplets, 
  FlaskConical, 
  TrendingUp
} from 'lucide-react';
import { useLanguage } from './i18n/LanguageContext';
import { useFarm } from './context/FarmContext';
import { Navbar } from './components/layout/Navbar';
import { MobileNav, NavTab } from './components/layout/MobileNav';
import { SoilHealthDashboard } from './components/telemetry/SoilHealthDashboard';
import { WeatherDashboard } from './components/weather/WeatherDashboard';
import { IrrigationScheduler } from './components/advisory/IrrigationScheduler';
import { FertilizerCalculator } from './components/advisory/FertilizerCalculator';
import { CropYieldPredictor } from './components/advisory/CropYieldPredictor';
import { AuthModal } from './components/auth/AuthModal';
import { ProfileModal } from './components/profile/ProfileModal';
import { SensorPairingModal } from './components/telemetry/SensorPairingModal';

export const App: React.FC = () => {
  const { t } = useLanguage();
  const { unreadAlertsCount } = useFarm();
  const [activeTab, setActiveTab] = useState<NavTab>('soil');

  const tabs: Array<{ id: NavTab; label: string; icon: React.ElementType; badge?: number }> = [
    { id: 'soil', label: t('tab_soil'), icon: Sprout, badge: unreadAlertsCount },
    { id: 'weather', label: t('tab_weather'), icon: CloudSun },
    { id: 'irrigation', label: t('tab_irrigation'), icon: Droplets },
    { id: 'fertilizer', label: t('tab_fertilizer'), icon: FlaskConical },
    { id: 'yield', label: t('tab_yield'), icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-stone-100/60 text-stone-900 flex flex-col font-sans selection:bg-agri-200">
      
      {/* Top Fixed Header */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-7 pb-24 md:pb-12">
        
        {/* Desktop Navigation Tabs */}
        <div className="hidden md:flex items-center space-x-2 bg-white p-1.5 rounded-2xl border border-stone-200 shadow-sm mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center space-x-2.5 relative ${
                  isActive
                    ? 'bg-agri-700 text-white shadow-md shadow-agri-700/20'
                    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-stone-500'}`} />
                <span>{tab.label}</span>

                {tab.badge && tab.badge > 0 ? (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    isActive ? 'bg-white text-agri-900' : 'bg-red-600 text-white animate-pulse'
                  }`}>
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* View Switcher */}
        <div className="transition-all duration-200">
          {activeTab === 'soil' && <SoilHealthDashboard />}
          {activeTab === 'weather' && <WeatherDashboard />}
          {activeTab === 'irrigation' && <IrrigationScheduler />}
          {activeTab === 'fertilizer' && <FertilizerCalculator />}
          {activeTab === 'yield' && <CropYieldPredictor />}
        </div>

      </main>

      {/* Mobile Bottom Navigation Bar */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Global Modals */}
      <AuthModal />
      <ProfileModal />
      <SensorPairingModal />

    </div>
  );
};

export default App;
