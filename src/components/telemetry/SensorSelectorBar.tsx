import React from 'react';
import { 
  Cpu, 
  Layers, 
  ChevronRight,
  Droplets
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';

export const SensorSelectorBar: React.FC = () => {
  const { t } = useLanguage();
  const { 
    pairedSensors, 
    activeSensorId, 
    setActiveSensorId, 
    pairingCode, 
    setIsPairingModalOpen 
  } = useFarm();

  return (
    <div className="bg-white rounded-2xl p-3 sm:p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
      
      {/* Left: Sensor Selector Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin">
        
        {/* All Sensors Field Average Pill */}
        <button
          onClick={() => setActiveSensorId('all')}
          className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 border ${
            activeSensorId === 'all'
              ? 'bg-agri-700 text-white border-agri-700 shadow-sm'
              : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{t('all_sensors_avg')}</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
            activeSensorId === 'all' ? 'bg-white/20 text-white' : 'bg-stone-200 text-stone-700'
          }`}>
            {pairedSensors.length}
          </span>
        </button>

        {/* Individual Probe Pills */}
        {pairedSensors.map((sensor) => {
          const isSelected = activeSensorId === sensor.sensor_id;
          return (
            <button
              key={sensor.id}
              onClick={() => setActiveSensorId(sensor.sensor_id)}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 border ${
                isSelected
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
              }`}
            >
              <Droplets className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-200' : 'text-blue-600'}`} />
              <span>{sensor.sensor_name}</span>
              <span className={`px-1.5 py-0.2 rounded-md font-mono text-[10px] font-extrabold ${
                isSelected ? 'bg-emerald-800 text-emerald-100' : 'bg-stone-200 text-stone-600'
              }`}>
                {sensor.readings.moisture}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Unique Code Badge & Manage Sensors Modal Trigger */}
      <div className="flex items-center space-x-2 self-start md:self-auto flex-shrink-0">
        <button
          onClick={() => setIsPairingModalOpen(true)}
          className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs font-bold shadow-sm transition-all"
        >
          <Cpu className="w-4 h-4 text-teal-700" />
          <span>Kit: <span className="font-mono text-teal-950 font-black">{pairingCode}</span></span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          <ChevronRight className="w-3.5 h-3.5 text-teal-600" />
        </button>
      </div>

    </div>
  );
};
