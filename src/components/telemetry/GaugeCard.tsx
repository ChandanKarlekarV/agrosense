import React from 'react';
import { LucideIcon } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export interface GaugeCardProps {
  title: string;
  value: number | string;
  unit: string;
  optimalRange?: [number, number];
  status: 'optimal' | 'good' | 'attention' | 'critical';
  statusText?: string;
  icon: LucideIcon;
  subtext?: string;
  min?: number;
  max?: number;
  progressPercent?: number;
}

export const GaugeCard: React.FC<GaugeCardProps> = ({
  title,
  value,
  unit,
  optimalRange,
  status,
  statusText,
  icon: Icon,
  subtext,
  min = 0,
  max = 100,
  progressPercent,
}) => {
  const { t } = useLanguage();

  // Status styling map
  const statusStyles = {
    optimal: {
      badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      iconBg: 'bg-emerald-50 text-emerald-700',
      barColor: 'bg-emerald-600',
      strokeColor: '#059669',
      defaultText: t('status_optimal'),
    },
    good: {
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      iconBg: 'bg-emerald-50 text-emerald-600',
      barColor: 'bg-emerald-500',
      strokeColor: '#10b981',
      defaultText: t('status_good'),
    },
    attention: {
      badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
      iconBg: 'bg-amber-50 text-amber-700',
      barColor: 'bg-amber-500',
      strokeColor: '#f59e0b',
      defaultText: t('status_attention'),
    },
    critical: {
      badgeBg: 'bg-red-100 text-red-900 border-red-300',
      iconBg: 'bg-red-50 text-red-700',
      barColor: 'bg-red-600',
      strokeColor: '#dc2626',
      defaultText: t('status_critical'),
    },
  }[status];

  // Calculate percentage if not explicitly provided
  const numValue = typeof value === 'number' ? value : parseFloat(value) || 0;
  const computedPercent = progressPercent !== undefined 
    ? Math.min(100, Math.max(0, progressPercent))
    : Math.min(100, Math.max(0, ((numValue - min) / (max - min)) * 100));

  // Circular gauge calculations
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (computedPercent / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
      
      {/* Top Row: Icon + Title + Status Badge */}
      <div>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2.5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${statusStyles.iconBg}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-stone-800 text-sm leading-tight">{title}</h4>
              {optimalRange && (
                <span className="text-[11px] font-semibold text-stone-400">
                  Target: {optimalRange[0]}–{optimalRange[1]} {unit}
                </span>
              )}
            </div>
          </div>

          <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold border ${statusStyles.badgeBg}`}>
            {statusText || statusStyles.defaultText}
          </span>
        </div>

        {/* Center Row: Numerical Value & Radial Mini-Dial */}
        <div className="flex items-center justify-between my-2">
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                {value}
              </span>
              <span className="text-sm font-bold text-stone-500">{unit}</span>
            </div>
          </div>

          {/* Radial SVG Dial */}
          <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
            <svg className="w-16 h-16 -rotate-90 transform" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r={radius}
                className="text-stone-100"
                strokeWidth="7"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r={radius}
                stroke={statusStyles.strokeColor}
                strokeWidth="7"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <span className="absolute text-[11px] font-extrabold text-stone-700">
              {Math.round(computedPercent)}%
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Row: Subtext / Agronomic Advice */}
      {subtext && (
        <div className="mt-3 pt-2.5 border-t border-stone-100">
          <p className="text-xs font-medium text-stone-600 line-clamp-2">
            {subtext}
          </p>
        </div>
      )}

    </div>
  );
};
