import React from 'react';
import { 
  AlertTriangle, 
  AlertCircle, 
  Volume2, 
  ArrowRight, 
  X, 
  CheckCircle2, 
  CloudRain
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';
import { AnomalyAlert } from '../../types/database';

export const AnomalyAlerts: React.FC = () => {
  const { t, speak } = useLanguage();
  const { alerts, dismissAlert, handleAlertAction } = useFarm();

  if (alerts.length === 0) {
    return (
      <div className="bg-emerald-50/80 rounded-2xl p-4 border border-emerald-200 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-emerald-950">Field Parameters are Balanced & Healthy</h4>
            <p className="text-xs text-emerald-800">All live telemetry metrics are within optimal agronomic thresholds.</p>
          </div>
        </div>
      </div>
    );
  }

  const getAlertStyles = (severity: AnomalyAlert['severity']) => {
    switch (severity) {
      case 'critical':
        return {
          cardBg: 'bg-red-50/90 border-red-200',
          iconBg: 'bg-red-100 text-red-700',
          titleColor: 'text-red-950',
          textColor: 'text-red-800',
          btnBg: 'bg-red-700 hover:bg-red-800 text-white shadow-red-700/20',
          icon: AlertTriangle,
        };
      case 'warning':
        return {
          cardBg: 'bg-amber-50/90 border-amber-200',
          iconBg: 'bg-amber-100 text-amber-800',
          titleColor: 'text-amber-950',
          textColor: 'text-amber-800',
          btnBg: 'bg-amber-700 hover:bg-amber-800 text-white shadow-amber-700/20',
          icon: AlertCircle,
        };
      case 'info':
      default:
        return {
          cardBg: 'bg-sky-50/90 border-sky-200',
          iconBg: 'bg-sky-100 text-sky-800',
          titleColor: 'text-sky-950',
          textColor: 'text-sky-800',
          btnBg: 'bg-sky-700 hover:bg-sky-800 text-white shadow-sky-700/20',
          icon: CloudRain,
        };
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-extrabold text-stone-900 flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
          <span>{t('anomaly_alerts')} ({alerts.length})</span>
        </h3>
      </div>

      {alerts.map((alert) => {
        const style = getAlertStyles(alert.severity);
        const Icon = style.icon;
        const titleText = t(alert.title_key, alert.params);
        const msgText = t(alert.message_key, alert.params);

        return (
          <div
            key={alert.id}
            className={`rounded-2xl p-4 sm:p-5 border shadow-sm ${style.cardBg} transition-all relative`}
          >
            <div className="flex items-start justify-between gap-3">
              
              {/* Left icon + content */}
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${style.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`text-sm sm:text-base font-bold ${style.titleColor}`}>
                    {titleText}
                  </h4>
                  <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${style.textColor}`}>
                    {msgText}
                  </p>

                  {/* Actions Row */}
                  <div className="flex flex-wrap items-center gap-2.5 mt-3.5">
                    {alert.action_label_key && (
                      <button
                        onClick={() => handleAlertAction(alert)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center space-x-1.5 ${style.btnBg}`}
                      >
                        <span>{t(alert.action_label_key)}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {/* Audio Readout */}
                    <button
                      onClick={() => speak(`${titleText}. ${msgText}`)}
                      className="px-2.5 py-1.5 rounded-xl bg-white text-stone-700 hover:bg-stone-100 border border-stone-200 text-xs font-bold shadow-sm transition-all flex items-center space-x-1"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-stone-600" />
                      <span className="hidden sm:inline">Listen</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Dismiss Button */}
              <button
                onClick={() => dismissAlert(alert.id)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-black/5 transition-colors flex-shrink-0"
                title={t('action_dismiss')}
              >
                <X className="w-4 h-4" />
              </button>

            </div>
          </div>
        );
      })}
    </div>
  );
};
