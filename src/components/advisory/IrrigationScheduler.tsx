import React, { useState } from 'react';
import { 
  Droplets, 
  Play, 
  Square, 
  Sparkles, 
  CloudRain, 
  ShieldCheck, 
  TrendingDown
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';

export const IrrigationScheduler: React.FC = () => {
  const { t } = useLanguage();
  const { 
    irrigationZones, 
    startIrrigation, 
    stopIrrigation, 
    toggleAutomation, 
    totalWaterSavedLitres,
    telemetry,
    activeCrop,
    weather
  } = useFarm();

  const [selectedDuration, setSelectedDuration] = useState<number>(30);
  const [activeZoneModal, setActiveZoneModal] = useState<string | null>(null);

  const tomorrowRain = weather?.daily?.[1]?.rain_probability ?? 0;

  const handleStartManual = (zoneName: string) => {
    startIrrigation(zoneName, selectedDuration);
    setActiveZoneModal(null);
  };

  const formatCountdown = (seconds?: number) => {
    if (!seconds || seconds <= 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-950 rounded-2xl p-6 text-white shadow-lg shadow-blue-950/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-blue-200 uppercase tracking-wider mb-1">
              <Droplets className="w-4 h-4" />
              <span>{t('tab_irrigation')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">{t('irrigation_title')}</h2>
            <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-xl">
              {t('irrigation_subtitle')}
            </p>
          </div>

          {/* Water Saved Counter Widget */}
          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 flex items-center space-x-3 self-start md:self-auto">
            <div className="w-10 h-10 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-blue-200">{t('water_saved_total')}</span>
              <span className="text-xl font-black text-white">
                {totalWaterSavedLitres.toLocaleString()} Litres
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Smart Rain Delay Alert Notice (if rain > 50%) */}
      {tomorrowRain >= 50 && (
        <div className="p-4 bg-sky-50 border border-sky-300 rounded-2xl flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center flex-shrink-0">
              <CloudRain className="w-5 h-5 text-sky-600" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-sky-950">Rain Delay Intelligence Activated</h4>
              <p className="text-xs text-sky-800">
                Weather forecast predicts {tomorrowRain}% rain tomorrow. Non-critical drip cycles are paused to prevent root waterlogging and save electricity.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-sky-200 text-sky-900 border border-sky-300 flex-shrink-0">
            Auto-Paused
          </span>
        </div>
      )}

      {/* Valve Controller Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {irrigationZones.map((zone) => {
          const isActive = zone.status === 'Active';
          const isPostponed = zone.status === 'Skipped_Rain' || (zone.status as any) === 'Postponed';

          return (
            <div
              key={zone.id}
              className={`rounded-2xl p-5 sm:p-6 border transition-all relative overflow-hidden flex flex-col justify-between ${
                isActive
                  ? 'bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent border-blue-400 shadow-md ring-2 ring-blue-500/20'
                  : 'bg-white border-stone-200 shadow-sm'
              }`}
            >
              
              {/* Top Row: Zone Name & Automation Toggle */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isActive ? 'bg-blue-600 text-white animate-pulse' : 'bg-stone-100 text-stone-700'
                    }`}>
                      <Droplets className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-stone-900 text-base">{zone.zone_name}</h3>
                      <span className="text-xs font-semibold text-stone-500">{activeCrop.name} Drip Line</span>
                    </div>
                  </div>

                  {/* Automation Switch */}
                  <button
                    onClick={() => toggleAutomation(zone.zone_name)}
                    className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all border ${
                      zone.automated
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-stone-100 text-stone-600 border-stone-300'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{zone.automated ? 'Auto-Pilot On' : 'Manual Mode'}</span>
                  </button>
                </div>

                {/* Status Indicator Banner */}
                <div className={`p-3.5 rounded-xl border mb-4 flex items-center justify-between ${
                  isActive
                    ? 'bg-blue-50 border-blue-200 text-blue-900'
                    : isPostponed
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-stone-50 border-stone-200 text-stone-700'
                }`}>
                  <div className="flex items-center space-x-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      isActive ? 'bg-blue-600 animate-ping' : isPostponed ? 'bg-amber-500' : 'bg-stone-400'
                    }`} />
                    <span className="text-xs font-bold">
                      {isActive
                        ? t('valve_status_active')
                        : isPostponed
                        ? t('valve_status_postponed')
                        : `${t('valve_status_idle')} • ${zone.scheduled_at}`}
                    </span>
                  </div>

                  {isActive && (
                    <span className="font-mono text-sm font-black text-blue-700 bg-white px-2 py-0.5 rounded-lg border border-blue-200">
                      {formatCountdown(zone.time_remaining_seconds)}
                    </span>
                  )}
                </div>

                {/* Telemetry Metrics for this Zone */}
                <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
                  <div className="bg-stone-50 p-3 rounded-xl border border-stone-200/80">
                    <span className="block text-[10px] font-bold uppercase text-stone-400">Current Moisture</span>
                    <span className="text-base font-extrabold text-blue-700">{Math.round(telemetry.moisture)}%</span>
                  </div>
                  <div className="bg-stone-50 p-3 rounded-xl border border-stone-200/80">
                    <span className="block text-[10px] font-bold uppercase text-stone-400">Target Moisture</span>
                    <span className="text-base font-extrabold text-stone-800">{zone.target_moisture}%</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-stone-100 flex items-center space-x-2">
                {isActive ? (
                  <button
                    onClick={() => stopIrrigation(zone.zone_name)}
                    className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all flex items-center justify-center space-x-2"
                  >
                    <Square className="w-4 h-4" />
                    <span>{t('stop_irrigation')}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setActiveZoneModal(zone.zone_name)}
                    className="w-full py-3 rounded-xl bg-agri-700 hover:bg-agri-800 text-white font-bold text-xs sm:text-sm shadow-md shadow-agri-700/20 transition-all flex items-center justify-center space-x-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>{t('start_manual_run')}</span>
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Manual Duration Picker Modal */}
      {activeZoneModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-stone-200">
            <h3 className="text-base font-bold text-stone-900 mb-1">{t('start_manual_run')}</h3>
            <p className="text-xs text-stone-500 mb-4">{activeZoneModal}</p>

            <label className="block text-xs font-bold text-stone-700 mb-2">{t('select_duration')}</label>
            <div className="grid grid-cols-4 gap-2 mb-6">
              {[15, 30, 45, 60].map((mins) => (
                <button
                  key={mins}
                  onClick={() => setSelectedDuration(mins)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    selectedDuration === mins
                      ? 'bg-agri-700 text-white border-agri-700 shadow-sm'
                      : 'bg-stone-50 text-stone-700 border-stone-300 hover:bg-stone-100'
                  }`}
                >
                  {mins} {t('minutes')}
                </button>
              ))}
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => setActiveZoneModal(null)}
                className="flex-1 py-2.5 rounded-xl border border-stone-300 text-xs font-bold text-stone-700 hover:bg-stone-50"
              >
                {t('action_dismiss')}
              </button>
              <button
                onClick={() => handleStartManual(activeZoneModal)}
                className="flex-1 py-2.5 rounded-xl bg-agri-700 hover:bg-agri-800 text-white text-xs font-bold shadow-md shadow-agri-700/20"
              >
                Start Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Agronomic Irrigation Advice Note */}
      <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200/80 text-xs text-stone-600 leading-relaxed flex items-start space-x-3">
        <Sparkles className="w-5 h-5 text-agri-600 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-stone-900 block mb-1">Precision Drip Insights</span>
          <span>{t('irrigation_savings_desc')} Early morning cycles (5:30 AM - 8:00 AM) reduce evapotranspiration losses by up to 35% compared to midday watering.</span>
        </div>
      </div>

    </div>
  );
};
