import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';
import { Activity, Droplets, Sparkles, Thermometer } from 'lucide-react';

export const TelemetryCharts: React.FC = () => {
  const { t } = useLanguage();
  const { telemetryHistory } = useFarm();
  const [selectedMetric, setSelectedMetric] = useState<'moisture' | 'npk' | 'temp'>('moisture');

  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm">
      {/* Header & Metric Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-agri-50 text-agri-700 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-stone-900 text-sm">{t('telemetry_history')}</h4>
            <p className="text-xs text-stone-500">Live IoT telemetry probe stream recorded over 24 hours</p>
          </div>
        </div>

        {/* Pill Selector */}
        <div className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200 self-start sm:self-auto">
          <button
            onClick={() => setSelectedMetric('moisture')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
              selectedMetric === 'moisture' ? 'bg-white text-blue-700 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>{t('moisture')}</span>
          </button>
          <button
            onClick={() => setSelectedMetric('npk')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
              selectedMetric === 'npk' ? 'bg-white text-emerald-700 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>NPK (mg/kg)</span>
          </button>
          <button
            onClick={() => setSelectedMetric('temp')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
              selectedMetric === 'temp' ? 'bg-white text-amber-700 shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>{t('soil_temp')}</span>
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={telemetryHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                fontSize: '12px',
                fontWeight: '600',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />

            {selectedMetric === 'moisture' && (
              <Line
                type="monotone"
                dataKey="moisture"
                name={t('moisture') + ' (%)'}
                stroke="#0284c7"
                strokeWidth={3}
                dot={{ r: 3, fill: '#0284c7' }}
                activeDot={{ r: 6 }}
              />
            )}

            {selectedMetric === 'npk' && (
              <>
                <Line
                  type="monotone"
                  dataKey="nitrogen"
                  name="Nitrogen (N)"
                  stroke="#16a34a"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#16a34a' }}
                />
                <Line
                  type="monotone"
                  dataKey="phosphorus"
                  name="Phosphorus (P)"
                  stroke="#ea580c"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#ea580c' }}
                />
                <Line
                  type="monotone"
                  dataKey="potassium"
                  name="Potassium (K)"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#8b5cf6' }}
                />
              </>
            )}

            {selectedMetric === 'temp' && (
              <>
                <Line
                  type="monotone"
                  dataKey="soil_temp"
                  name={t('soil_temp') + ' (°C)'}
                  stroke="#d97706"
                  strokeWidth={3}
                  dot={{ r: 3, fill: '#d97706' }}
                />
                <Line
                  type="monotone"
                  dataKey="ph"
                  name="Soil pH"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                />
              </>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
