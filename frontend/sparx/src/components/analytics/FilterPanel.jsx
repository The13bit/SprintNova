'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { fetchData } from '../../lib/api/fetchData';

export default function FilterPanel({ onFilterChange }) {
  const [academicYears, setAcademicYears] = useState([]);
  const [branches, setBranches] = useState([]);
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Fetch academic years and branches on mount
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        setIsLoading(true);
        const [yearsData, branchesData] = await Promise.all([
          fetchData('academic_years', { orderBy: { column: 'code', ascending: false } }),
          fetchData('branches', { orderBy: { column: 'name', ascending: true } }),
        ]);

        setAcademicYears(yearsData || []);
        setBranches(branchesData || []);
      } catch (error) {
        console.error('Error loading filter options:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadFilterOptions();
  }, []);

  // Notify parent of filter changes
  useEffect(() => {
    const filters = {};
    if (selectedYear) filters.academic_year_id = selectedYear;
    if (selectedBranch) filters.branch_id = selectedBranch;
    onFilterChange(filters);
  }, [selectedYear, selectedBranch, onFilterChange]);

  const handleClearFilters = () => {
    setSelectedYear('');
    setSelectedBranch('');
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="h-10 bg-slate-100 rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const hasActiveFilters = selectedYear || selectedBranch;

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Academic Year Filter */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3">
            Academic Year
          </label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
          >
            <option value="">All Years</option>
            {academicYears.map((year) => (
              <option key={year.id} value={year.id}>
                {year.code}
              </option>
            ))}
          </select>
        </div>

        {/* Branch Filter */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3">
            Department/Class
          </label>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
          >
            <option value="">All Departments</option>
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleClearFilters}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors"
          >
            <X className="w-4 h-4" />
            Clear Filters
          </button>
        </div>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-slate-200">
          <p className="text-sm text-slate-600 mb-3">Active Filters:</p>
          <div className="flex flex-wrap gap-2">
            {selectedYear && (
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                Year: {academicYears.find((y) => y.id == selectedYear)?.code}
                <button
                  onClick={() => setSelectedYear('')}
                  className="ml-1 hover:text-blue-900"
                >
                  ✕
                </button>
              </span>
            )}
            {selectedBranch && (
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                Department: {branches.find((b) => b.id == selectedBranch)?.name}
                <button
                  onClick={() => setSelectedBranch('')}
                  className="ml-1 hover:text-blue-900"
                >
                  ✕
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
