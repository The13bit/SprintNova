'use client';

import { useState, useMemo } from 'react';
import { ArrowUp, ArrowDown, Award } from 'lucide-react';

export default function DepartmentStandings({ standings = [], isLoading = false }) {
  const [sortBy, setSortBy] = useState('points');

  const sortedStandings = useMemo(() => {
    if (!standings || standings.length === 0) return [];

    return [...standings].sort((a, b) => {
      switch (sortBy) {
        case 'points':
          return b.totalPoints - a.totalPoints;
        case 'medals':
          return (b.gold + b.silver + b.bronze) - (a.gold + a.silver + a.bronze);
        case 'gold':
          return b.gold - a.gold;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }, [standings, sortBy]);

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

  if (!standings || standings.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
        <Award className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500">No standings data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      {/* Header with Sort Controls */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-900">Department Standings</h3>
          <div className="flex gap-2">
            {['points', 'medals', 'gold', 'name'].map((option) => (
              <button
                key={option}
                onClick={() => setSortBy(option)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  sortBy === option
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                }`}
              >
                {option === 'points' && 'Points'}
                {option === 'medals' && 'Medals'}
                {option === 'gold' && 'Gold'}
                {option === 'name' && 'Name'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Rank</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Department</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                  Gold
                </span>
              </th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                  Silver
                </span>
              </th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  Bronze
                </span>
              </th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-slate-700">Total Medals</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-slate-700">Points</th>
            </tr>
          </thead>
          <tbody>
            {sortedStandings.map((department, index) => {
              const totalMedals = department.gold + department.silver + department.bronze;
              const isTopThree = index < 3;

              return (
                <tr
                  key={department.id}
                  className={`border-b border-slate-200 transition-colors hover:bg-blue-50 ${
                    isTopThree ? 'bg-slate-50' : ''
                  }`}
                >
                  {/* Rank */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div
                        className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-white ${
                          index === 0
                            ? 'bg-gradient-to-br from-yellow-400 to-yellow-600'
                            : index === 1
                            ? 'bg-gradient-to-br from-slate-300 to-slate-500'
                            : index === 2
                            ? 'bg-gradient-to-br from-orange-400 to-orange-600'
                            : 'bg-gradient-to-br from-blue-400 to-blue-600'
                        }`}
                      >
                        {index + 1}
                      </div>
                    </div>
                  </td>

                  {/* Department Name */}
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-900">{department.name}</p>
                  </td>

                  {/* Gold */}
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100 text-yellow-700 font-bold">
                      {department.gold}
                    </span>
                  </td>

                  {/* Silver */}
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold">
                      {department.silver}
                    </span>
                  </td>

                  {/* Bronze */}
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-700 font-bold">
                      {department.bronze}
                    </span>
                  </td>

                  {/* Total Medals */}
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
                      {totalMedals}
                    </span>
                  </td>

                  {/* Points */}
                  <td className="px-6 py-4 text-right">
                    <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      {department.totalPoints}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer Stats */}
      <div className="bg-slate-50 border-t border-slate-200 p-4 grid grid-cols-4 gap-4">
        <div className="text-center">
          <p className="text-xs text-slate-600 mb-1">Total Gold</p>
          <p className="text-2xl font-bold text-yellow-600">
            {sortedStandings.reduce((sum, d) => sum + d.gold, 0)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-600 mb-1">Total Silver</p>
          <p className="text-2xl font-bold text-slate-600">
            {sortedStandings.reduce((sum, d) => sum + d.silver, 0)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-600 mb-1">Total Bronze</p>
          <p className="text-2xl font-bold text-orange-600">
            {sortedStandings.reduce((sum, d) => sum + d.bronze, 0)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-600 mb-1">Departments</p>
          <p className="text-2xl font-bold text-blue-600">{sortedStandings.length}</p>
        </div>
      </div>
    </div>
  );
}
