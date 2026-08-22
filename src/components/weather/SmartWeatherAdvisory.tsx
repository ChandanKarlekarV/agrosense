import React from 'react';
import { CloudRain, Wind, AlertCircle, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';

export const SmartWeatherAdvisory: React.FC = () => {
  const { t, speak } = useLanguage();
  const { weather, activeCrop } = useFarm();

  if (!weather) return null;

  const tomorrowRain = weather.daily?.[1]?.rain_probability ?? 0;
  const currentTemp = weather.current.temperature;
  const currentHumidity = weather.current.relative_humidity;
  const currentWind = weather.current.wind_speed;

  // Advisory logic
  const advisories: Array<{
    type: 'rain' | 'spray' | 'fungal' | 'heat';
    title: string;
    description: string;
    icon: React.ElementType;
    badgeColor: string;
    cardColor: string;
  }> = [];

  if (tomorrowRain >= 60) {
    advisories.push({
      type: 'rain',
      title: t('alert_rain_delay_title'),
      description: t('alert_rain_delay_msg', { rain_prob: tomorrowRain }),
      icon: CloudRain,
      badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
      cardColor: 'bg-blue-50/90 border-blue-200',
    });
  }

  if (currentWind < 12 && tomorrowRain < 30) {
    advisories.push({
      type: 'spray',
      title: 'Pesticide & Foliar Spray Advisory',
      description: t('advisory_spray_safe'),
      icon: CheckCircle2,
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      cardColor: 'bg-emerald-50/90 border-emerald-200',
    });
  }

  if (currentHumidity > 80 && currentTemp > 24) {
    advisories.push({
      type: 'fungal',
      title: 'Fungal Disease Risk Alert',
      description: t('advisory_fungal_risk'),
      icon: AlertCircle,
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      cardColor: 'bg-amber-50/90 border-amber-200',
    });
  }

  if (currentTemp > 35) {
    advisories.push({
      type: 'heat',
      title: 'Evapotranspiration & Heat Stress',
      description: t('advisory_evapotranspiration'),
      icon: Wind,
      badgeColor: 'bg-orange-100 text-orange-900 border-orange-300',
      cardColor: 'bg-orange-50/90 border-orange-200',
    });
  }

  if (advisories.length === 0) {
    advisories.push({
      type: 'spray',
      title: 'Favorable Agronomic Weather',
      description: `Normal weather pattern in your district. Continue scheduled farm management for ${activeCrop.name}.`,
      icon: Sparkles,
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      cardColor: 'bg-emerald-50/90 border-emerald-200',
    });
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-extrabold text-stone-900 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-agri-600" />
          <span>{t('smart_advisory_title')}</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {advisories.map((adv, idx) => {
          const Icon = adv.icon;
          return (
            <div
              key={idx}
              className={`rounded-2xl p-4 border shadow-sm ${adv.cardColor} flex items-start justify-between gap-3`}
            >
              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                  <Icon className="w-5 h-5 text-stone-800" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900">{adv.title}</h4>
                  <p className="text-xs text-stone-700 mt-1 leading-relaxed">{adv.description}</p>
                </div>
              </div>

              <button
                onClick={() => speak(`${adv.title}. ${adv.description}`)}
                className="p-1.5 rounded-lg bg-white hover:bg-stone-100 border border-stone-200 text-stone-600 shadow-sm flex-shrink-0"
                title="Read aloud"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
