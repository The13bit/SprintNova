'use client';

import { Trophy, TrendingUp } from 'lucide-react';

export default function LeaderboardTable({ leaderboard = { topClasses: [], topDepartments: [] }, activeTab = 'classes', onTabChange = null, isLoading = false }) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-slate-100 rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const data = activeTab === 'classes' ? leaderboard.topClasses : leaderboard.topDepartments;
  const isEmpty = !data || data.length === 0;

  const getRankBgColor = (rank) => {
    if (rank === 1) return 'from-yellow-400 to-yellow-600';
    if (rank === 2) return 'from-slate-300 to-slate-500';
    if (rank === 3) return 'from-orange-400 to-orange-600';
    return 'from-blue-400 to-blue-600';
  };

  const getRankTextColor = (rank) => {
    if (rank === 1) return 'text-yellow-600';
    if (rank === 2) return 'text-slate-600';
    if (rank === 3) return 'text-orange-600';
    return 'text-blue-600';
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-6 h-6 text-yellow-600" />
          <h3 className="text-xl font-bold text-slate-900">Top Leaderboard</h3>
        </div>

        {/* Tab Buttons */}
        {onTabChange && (
          <div className="flex gap-2">
            <button
              onClick={() => onTabChange('classes')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'classes'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
              }`}
            >
              Top Classes
            </button>
            <button
              onClick={() => onTabChange('departments')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'departments'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
              }`}
            >
              Top Departments
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {isEmpty ? (
        <div className="p-12 text-center">
          <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">No data available</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-200">
          {data.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className={`p-6 transition-colors hover:bg-blue-50 ${
                index < 3 ? 'bg-gradient-to-r' : ''
              } ${
                index === 0
                  ? 'from-yellow-50 to-transparent'
                  : index === 1
                  ? 'from-slate-50 to-transparent'
                  : index === 2
                  ? 'from-orange-50 to-transparent'
                  : ''
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Rank Badge */}
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-white bg-gradient-to-br ${getRankBgColor(item.rank)}`}
                >
                  {item.rank}
                </div>

                {/* Name and Details */}
                <div className="flex-1">
                  <p className="font-semibold text-slate-900 text-lg">{item.name}</p>
                  <div className="flex gap-4 mt-1">
                    {activeTab === 'classes' ? (
                      <>
                        <span className="text-xs text-yellow-600">
                          🥇 Gold: {item.gold}
                        </span>
                        <span className="text-xs text-slate-600">
                          🥈 Silver: {item.silver}
                        </span>
                        <span className="text-xs text-orange-600">
                          🥉 Bronze: {item.bronze}
                        </span>
                      </>
                    ) : (
                      <span className="text-xs text-blue-600">
                        🏅 Medals: {item.medals}
                      </span>
                    )}
                  </div>
                </div>

                {/* Points */}
                <div className="text-right">
                  <div className={`text-3xl font-bold ${getRankTextColor(item.rank)}`}>
                    {item.totalPoints}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Points</p>
                </div>
              </div>

              {/* Progress Bar */}
              {data.length > 0 && data[0] && (
                <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all rounded-full ${
                      index === 0
                        ? 'bg-gradient-to-r from-yellow-400 to-yellow-600'
                        : index === 1
                        ? 'bg-gradient-to-r from-slate-300 to-slate-500'
                        : index === 2
                        ? 'bg-gradient-to-r from-orange-400 to-orange-600'
                        : 'bg-gradient-to-r from-blue-400 to-blue-600'
                    }`}
                    style={{ width: `${(item.totalPoints / data[0].totalPoints) * 100}%` }}
                  ></div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Footer Summary */}
      {!isEmpty && (
        <div className="bg-slate-50 border-t border-slate-200 p-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <TrendingUp className="w-4 h-4" />
            <span>
              {activeTab === 'classes'
                ? 'Showing top performing classes based on total medal points'
                : 'Showing top performing departments based on medal tally'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
