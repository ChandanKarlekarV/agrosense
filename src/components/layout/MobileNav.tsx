import React from 'react';
import { 
  Sprout, 
  CloudSun, 
  Droplets, 
  FlaskConical, 
  TrendingUp 
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';

export type NavTab = 'soil' | 'weather' | 'irrigation' | 'fertilizer' | 'yield';

interface MobileNavProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, setActiveTab }) => {
  const { t } = useLanguage();
  const { unreadAlertsCount } = useFarm();

  const tabs: Array<{ id: NavTab; label: string; icon: React.ElementType; badge?: number }> = [
    { id: 'soil', label: t('tab_soil'), icon: Sprout, badge: unreadAlertsCount },
    { id: 'weather', label: t('tab_weather'), icon: CloudSun },
    { id: 'irrigation', label: t('tab_irrigation'), icon: Droplets },
    { id: 'fertilizer', label: t('tab_fertilizer'), icon: FlaskConical },
    { id: 'yield', label: t('tab_yield'), icon: TrendingUp },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/98 backdrop-blur-lg border-t border-stone-200 shadow-lg md:hidden">
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1 transition-all ${
                isActive
                  ? 'text-agri-700 font-bold'
                  : 'text-stone-500 hover:text-stone-800 font-medium'
              }`}
            >
              {tab.badge && tab.badge > 0 ? (
                <span className="absolute top-1.5 right-4 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center font-extrabold animate-pulse">
                  {tab.badge}
                </span>
              ) : null}

              <div className={`p-1 rounded-xl transition-all ${isActive ? 'bg-agri-100 scale-110' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] leading-tight mt-0.5 tracking-tight truncate max-w-[62px]">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
