'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, Filter, Download, Upload } from 'lucide-react';
import Link from 'next/link';
import { useMedalTallyData } from '../../hooks/useMedalTallyData';
import MedalTallyStatCard from './MedalTallyStatCard';
import MedalTallyCard from './MedalTallyCard';
import DepartmentStandings from './DepartmentStandings';
import LeaderboardTable from './LeaderboardTable';
import FilterPanel from './FilterPanel';

export default function MedalTallyAndStandingsDashboard() {
  const [filters, setFilters] = useState({});
  const [leaderboardTab, setLeaderboardTab] = useState('classes');
  const [showFilters, setShowFilters] = useState(false);

  const {
    medalTally,
    standings,
    leaderboard,
    stats,
    isLoading,
    error,
    refetch,
  } = useMedalTallyData(filters);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleRefresh = () => {
    refetch();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Medal Tally & Standings
              </h1>
              <p className="text-slate-300">
                Medal tracking, department rankings, and leaderboards (manual refresh)
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
              <Link
                href="/analytics/import"
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
              >
                <Upload className="w-4 h-4" />
                Import
              </Link>
              <Link
                href="/analytics/email"
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
              >
                <Upload className="w-4 h-4" />
                Send Mail
              </Link>
              <Link
                href="/analytics/export"
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </Link>
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                Load Data
              </button>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mb-6">
              <FilterPanel onFilterChange={handleFilterChange} />
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg">
              <p className="text-red-200">
                Error loading data: {error}
              </p>
            </div>
          )}
        </div>

        {/* Empty State - No Data Loaded */}
        {!isLoading && medalTally.length === 0 && !error && (
          <div className="mb-8 p-12 bg-slate-800 border border-slate-700 rounded-lg text-center">
            <div className="text-slate-400 mb-4">
              <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <p className="text-lg font-semibold mb-2">No Data Loaded</p>
              <p className="text-sm text-slate-500 mb-6">Click the "Load Data" button to fetch medal tally and standings data</p>
              <button
                onClick={handleRefresh}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Load Data Now
              </button>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        {(isLoading || medalTally.length > 0) && (
          <div className="mb-8">
            <MedalTallyStatCard stat={stats} isLoading={isLoading} />
          </div>
        )}

        {/* Main Content Grid */}
        {(isLoading || medalTally.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left: Medal Tally Cards */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-white mb-4">
                Class Medal Tally
              </h2>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-32 bg-slate-700 rounded-lg animate-pulse"
                  />
                ))}
              </div>
            ) : medalTally && medalTally.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {medalTally.map((branch, index) => (
                  <MedalTallyCard
                    key={branch.id}
                    branch={branch}
                    rank={index + 1}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-slate-800 rounded-lg border border-slate-700">
                <p className="text-slate-400">No medal data available</p>
              </div>
            )}
          </div>

          {/* Right: Top Leaderboard */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-white mb-4">
                Top Performers
              </h2>
            </div>
            <LeaderboardTable
              leaderboard={leaderboard}
              activeTab={leaderboardTab}
              onTabChange={setLeaderboardTab}
              isLoading={isLoading}
            />
          </div>
        </div>
        )}

        {/* Department Standings Table */}
        {(isLoading || standings.length > 0) && (
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white mb-4">
              Full Department Standings
            </h2>
          </div>
          <DepartmentStandings
            standings={standings}
            isLoading={isLoading}
          />
        </div>
        )}

        {/* Footer Info */}
        <div className="mt-8 p-4 bg-slate-800 border border-slate-700 rounded-lg text-center text-slate-400 text-sm">
          <p>
            Medal Points: 🥇 Gold (3 pts) • 🥈 Silver (2 pts) • 🥉 Bronze (1 pt)
          </p>
        </div>
      </div>
    </div>
  );
}
