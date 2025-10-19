'use client';

import { Trophy, Medal } from 'lucide-react';

export default function MedalTallyCard({ branch, rank = null }) {
  const medalColors = {
    gold: 'from-yellow-400 to-yellow-600',
    silver: 'from-slate-300 to-slate-500',
    bronze: 'from-orange-400 to-orange-600',
  };

  const medalIcons = {
    gold: <Medal className="w-5 h-5 text-yellow-600" />,
    silver: <Medal className="w-5 h-5 text-slate-600" />,
    bronze: <Medal className="w-5 h-5 text-orange-600" />,
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200 p-6 hover:shadow-lg transition-shadow">
      {/* Header with Rank and Name */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {rank && (
            <div className="inline-flex items-center gap-2 mb-2">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-white ${
                rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                rank === 2 ? 'bg-gradient-to-br from-slate-300 to-slate-500' :
                rank === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                'bg-gradient-to-br from-blue-400 to-blue-600'
              }`}>
                {rank}
              </div>
              <span className="text-sm font-semibold text-slate-600">
                {rank === 1 ? '1st Place' : rank === 2 ? '2nd Place' : rank === 3 ? '3rd Place' : `${rank}th Place`}
              </span>
            </div>
          )}
          <h3 className="text-xl font-bold text-slate-900 mb-1">{branch.name}</h3>
          <p className="text-sm text-slate-500">{branch.eventCount} events participated</p>
        </div>
        <Trophy className={`w-6 h-6 ${
          rank === 1 ? 'text-yellow-500' :
          rank === 2 ? 'text-slate-500' :
          rank === 3 ? 'text-orange-500' :
          'text-blue-500'
        }`} />
      </div>

      {/* Medals Grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {/* Gold Medals */}
        <div className={`bg-gradient-to-br ${medalColors.gold} rounded-lg p-4 text-white`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium opacity-90">Gold</span>
            {medalIcons.gold}
          </div>
          <p className="text-2xl font-bold">{branch.gold}</p>
        </div>

        {/* Silver Medals */}
        <div className={`bg-gradient-to-br ${medalColors.silver} rounded-lg p-4 text-white`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium opacity-90">Silver</span>
            {medalIcons.silver}
          </div>
          <p className="text-2xl font-bold">{branch.silver}</p>
        </div>

        {/* Bronze Medals */}
        <div className={`bg-gradient-to-br ${medalColors.bronze} rounded-lg p-4 text-white`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium opacity-90">Bronze</span>
            {medalIcons.bronze}
          </div>
          <p className="text-2xl font-bold">{branch.bronze}</p>
        </div>
      </div>

      {/* Total Points */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-slate-700">Total Points</span>
          <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            {branch.totalPoints}
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Based on: Gold (3pts) • Silver (2pts) • Bronze (1pt)
        </p>
      </div>
    </div>
  );
}
