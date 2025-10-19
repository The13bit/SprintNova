'use client';

import { useEffect } from 'react';
import { Download, FileText, FileJson, FileCode, Printer, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useExportMedalTally } from '@/hooks/useExportMedalTally';

export default function ExportPage() {
  const {
    mainEventYears,
    selectedYear,
    exportData,
    isLoadingYears,
    isLoadingData,
    error,
    loadMainEventYears,
    loadDataForYear,
    exportToCSV,
    exportToJSON,
    exportToHTML,
    exportToPDF,
  } = useExportMedalTally();

  // Load available years on mount
  useEffect(() => {
    loadMainEventYears();
  }, [loadMainEventYears]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/analytics"
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Analytics
          </Link>

          <h1 className="text-4xl font-bold text-white mb-2">
            Export Medal Tally Data
          </h1>
          <p className="text-slate-300">
            Export medal tally and standings data by main event year
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg">
            <p className="text-red-200">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Year Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                Select Year
              </h2>

              {isLoadingYears ? (
                <div className="space-y-2">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-10 bg-slate-100 rounded animate-pulse" />
                  ))}
                </div>
              ) : mainEventYears && mainEventYears.length > 0 ? (
                <div className="space-y-2">
                  {mainEventYears.map((item) => (
                    <button
                      key={item.year}
                      onClick={() => loadDataForYear(item.year)}
                      disabled={isLoadingData}
                      className={`w-full px-4 py-3 rounded-lg text-left font-medium transition-all ${
                        selectedYear === item.year
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-50 text-slate-900 border border-slate-200 hover:bg-slate-100'
                      } disabled:opacity-50`}
                    >
                      <div className="flex justify-between items-center">
                        <span>Year {item.year}</span>
                        <span className="text-xs opacity-75">
                          {item.subEventCount} events
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 text-center py-8">
                  No years available
                </p>
              )}
            </div>
          </div>

          {/* Right: Export Options and Preview */}
          <div className="lg:col-span-2 space-y-6">
            {/* Loading State */}
            {isLoadingData && (
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"></div>
                  </div>
                  <span className="ml-4 text-slate-600">Loading data...</span>
                </div>
              </div>
            )}

            {/* Export Options */}
            {!isLoadingData && exportData && (
              <>
                {/* Summary Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-yellow-700 mb-1">Total Events</p>
                    <p className="text-2xl font-bold text-yellow-900">
                      {exportData.summary.totalEvents}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-blue-700 mb-1">Departments</p>
                    <p className="text-2xl font-bold text-blue-900">
                      {exportData.summary.totalDepartments}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-green-700 mb-1">Total Medals</p>
                    <p className="text-2xl font-bold text-green-900">
                      {exportData.summary.totalGold + exportData.summary.totalSilver + exportData.summary.totalBronze}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4">
                    <p className="text-xs font-semibold text-purple-700 mb-1">Report Year</p>
                    <p className="text-2xl font-bold text-purple-900">
                      {exportData.year}
                    </p>
                  </div>
                </div>

                {/* Export Buttons */}
                <div className="bg-white rounded-lg border border-slate-200 p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">
                    Export Formats
                  </h3>

                  <div className="space-y-3">
                    {/* CSV Export */}
                    <button
                      onClick={exportToCSV}
                      className="w-full flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <FileText className="w-6 h-6 text-orange-600" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-slate-900">Export as CSV</p>
                        <p className="text-sm text-slate-500">
                          Spreadsheet format - Easy to use in Excel or Google Sheets
                        </p>
                      </div>
                      <Download className="w-5 h-5 text-slate-400" />
                    </button>

                    {/* JSON Export */}
                    <button
                      onClick={exportToJSON}
                      className="w-full flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <FileJson className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-slate-900">Export as JSON</p>
                        <p className="text-sm text-slate-500">
                          JSON format - Structured data for integration
                        </p>
                      </div>
                      <Download className="w-5 h-5 text-slate-400" />
                    </button>

                    {/* HTML Export */}
                    <button
                      onClick={exportToHTML}
                      className="w-full flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <FileCode className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-slate-900">Export as HTML</p>
                        <p className="text-sm text-slate-500">
                          Web format - Professional report ready to view in browser
                        </p>
                      </div>
                      <Download className="w-5 h-5 text-slate-400" />
                    </button>

                    {/* PDF Print */}
                    <button
                      onClick={exportToPDF}
                      className="w-full flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <Printer className="w-6 h-6 text-red-600" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-slate-900">Print as PDF</p>
                        <p className="text-sm text-slate-500">
                          Print to PDF - Professional formatted report
                        </p>
                      </div>
                      <Printer className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                </div>

                {/* Preview Section */}
                <div className="bg-white rounded-lg border border-slate-200 p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">
                    Medal Tally Preview
                  </h3>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50">
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">
                            Rank
                          </th>
                          <th className="px-4 py-2 text-left font-semibold text-slate-700">
                            Department
                          </th>
                          <th className="px-4 py-2 text-center font-semibold text-yellow-700">
                            Gold
                          </th>
                          <th className="px-4 py-2 text-center font-semibold text-slate-700">
                            Silver
                          </th>
                          <th className="px-4 py-2 text-center font-semibold text-orange-700">
                            Bronze
                          </th>
                          <th className="px-4 py-2 text-right font-semibold text-blue-700">
                            Points
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {exportData.medalTally.slice(0, 5).map((dept, index) => (
                          <tr
                            key={dept.branchId}
                            className={`border-b border-slate-200 ${
                              index === 0
                                ? 'bg-yellow-50'
                                : index === 1
                                ? 'bg-slate-50'
                                : index === 2
                                ? 'bg-orange-50'
                                : ''
                            }`}
                          >
                            <td className="px-4 py-3 font-semibold text-slate-900">
                              #{index + 1}
                            </td>
                            <td className="px-4 py-3 text-slate-900">
                              {dept.branchName}
                            </td>
                            <td className="px-4 py-3 text-center font-bold text-yellow-700">
                              {dept.gold}
                            </td>
                            <td className="px-4 py-3 text-center font-bold text-slate-700">
                              {dept.silver}
                            </td>
                            <td className="px-4 py-3 text-center font-bold text-orange-700">
                              {dept.bronze}
                            </td>
                            <td className="px-4 py-3 text-right font-bold text-blue-700">
                              {dept.totalPoints}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {exportData.medalTally.length > 5 && (
                    <p className="text-sm text-slate-500 mt-4 text-center">
                      ... and {exportData.medalTally.length - 5} more departments
                    </p>
                  )}
                </div>
              </>
            )}

            {/* Empty State */}
            {!isLoadingData && !exportData && (
              <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
                <p className="text-slate-500 mb-2">Select a year to load data</p>
                <p className="text-sm text-slate-400">
                  Choose from the available years on the left
                </p>
              </div>
            )}
          </div>
        </div>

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
