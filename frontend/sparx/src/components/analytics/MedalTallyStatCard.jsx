'use client';

import { Trophy, Medal } from 'lucide-react';

export default function MedalTallyStatCard({ stat, isLoading = false }) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-6 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
        <div className="h-8 bg-slate-200 rounded w-1/3"></div>
      </div>
    );
  }

  const stats = [
    {
      label: 'Total Gold',
      value: stat.totalGold,
      icon: Medal,
      color: 'from-yellow-400 to-yellow-600',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-600',
    },
    {
      label: 'Total Silver',
      value: stat.totalSilver,
      icon: Medal,
      color: 'from-slate-300 to-slate-500',
      bgColor: 'bg-slate-50',
      textColor: 'text-slate-600',
    },
    {
      label: 'Total Bronze',
      value: stat.totalBronze,
      icon: Medal,
      color: 'from-orange-400 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
    {
      label: 'Total Medals',
      value: stat.totalMedals,
      icon: Trophy,
      color: 'from-blue-400 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      label: 'Participating Departments',
      value: stat.totalParticipants,
      icon: Trophy,
      color: 'from-purple-400 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className={`${item.bgColor} rounded-lg border border-slate-200 p-4 hover:shadow-lg transition-shadow`}
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs font-medium text-slate-600">{item.label}</span>
              <Icon className={`w-5 h-5 ${item.textColor}`} />
            </div>
            <div className={`text-3xl font-bold ${item.textColor}`}>
              {item.value}
            </div>
          </div>
        );
      })}
    </div>
  );
}
