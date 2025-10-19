'use client';

import { useEffect, useRef } from 'react';
import {
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  Download,
  ArrowLeft,
  Loader,
} from 'lucide-react';
import Link from 'next/link';
import { useRecipientImport } from '@/hooks/useRecipientImport';

export default function RecipientImportPage() {
  const fileInputRef = useRef(null);
  const {
    file,
    parsedData,
    validRows,
    invalidRows,
    summary,
    insertResult,
    isLoading,
    isInserting,
    error,
    handleFileSelect,
    parseFile,
    insertData,
    downloadErrors,
    reset,
    loadValidationData,
  } = useRecipientImport();

  // Load validation data on mount
  useEffect(() => {
    loadValidationData();
  }, [loadValidationData]);

  const handleFileInputChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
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
            Import Recipients
          </h1>
          <p className="text-slate-300">
            Upload CSV or Excel files to import recipients with Name, Year, Branch, and Email
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-200">{error}</p>
            </div>
          </div>
        )}

        {!parsedData ? (
          /* File Upload Section */
          <div className="bg-white rounded-lg border border-slate-200 p-12">
            <div className="max-w-2xl mx-auto text-center">
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileInputChange}
                className="hidden"
              />

              <div
                onClick={triggerFileInput}
                className="border-2 border-dashed border-slate-300 rounded-lg p-12 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <Upload className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  Drop your file here or click to browse
                </h2>
                <p className="text-slate-600 mb-4">
                  Supported formats: CSV, Excel (.xlsx, .xls)
                </p>

                {file && (
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-900 font-medium">
                      📁 {file.name}
                    </p>
                    <p className="text-xs text-blue-700 mt-1">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                )}
              </div>

              {file && (
                <button
                  onClick={parseFile}
                  disabled={isLoading}
                  className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 mx-auto"
                >
                  {isLoading ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <FileText className="w-4 h-4" />
                      Parse File
                    </>
                  )}
                </button>
              )}

              <div className="mt-8 p-6 bg-slate-50 rounded-lg">
                <h3 className="text-sm font-semibold text-slate-900 mb-3">
                  Expected CSV/Excel Format:
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-200">
                        <th className="px-3 py-2 text-left font-semibold">Name</th>
                        <th className="px-3 py-2 text-left font-semibold">Year</th>
                        <th className="px-3 py-2 text-left font-semibold">Branch</th>
                        <th className="px-3 py-2 text-left font-semibold">Email</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-300">
                        <td className="px-3 py-2">John Doe</td>
                        <td className="px-3 py-2">2024</td>
                        <td className="px-3 py-2">Class A</td>
                        <td className="px-3 py-2">john@example.com</td>
                      </tr>
                      <tr className="border-b border-slate-300">
                        <td className="px-3 py-2">Jane Smith</td>
                        <td className="px-3 py-2">2023</td>
                        <td className="px-3 py-2">Class B</td>
                        <td className="px-3 py-2">jane@example.com</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Results Section */
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-blue-700 mb-1">Total Rows</p>
                <p className="text-3xl font-bold text-blue-900">{summary?.totalRows}</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-green-700 mb-1">Valid</p>
                <p className="text-3xl font-bold text-green-900">{summary?.validCount}</p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-red-700 mb-1">Invalid</p>
                <p className="text-3xl font-bold text-red-900">{summary?.invalidCount}</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-purple-700 mb-1">Success Rate</p>
                <p className="text-3xl font-bold text-purple-900">{summary?.successRate}%</p>
              </div>
            </div>

            {/* Valid Rows Table */}
            {validRows.length > 0 && (
              <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                <div className="bg-green-50 border-b border-slate-200 p-4 flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h2 className="text-lg font-bold text-slate-900">
                    Valid Records ({validRows.length})
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                          Row
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                          Year
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                          Branch
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {validRows.slice(0, 10).map((row, idx) => (
                        <tr
                          key={idx}
                          className="border-b border-slate-200 hover:bg-slate-50"
                        >
                          <td className="px-6 py-3 text-sm text-slate-600">
                            {row.rowNumber}
                          </td>
                          <td className="px-6 py-3 text-sm text-slate-900">
                            {row.name}
                          </td>
                          <td className="px-6 py-3 text-sm text-slate-900">
                            {row.email}
                          </td>
                          <td className="px-6 py-3 text-sm text-slate-600">
                            {row.year || '-'}
                          </td>
                          <td className="px-6 py-3 text-sm text-slate-600">
                            {row.branch || '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {validRows.length > 10 && (
                  <div className="bg-slate-50 border-t border-slate-200 p-3 text-center text-sm text-slate-600">
                    ... and {validRows.length - 10} more valid records
                  </div>
                )}
              </div>
            )}

            {/* Invalid Rows Table */}
            {invalidRows.length > 0 && (
              <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                <div className="bg-red-50 border-b border-slate-200 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <h2 className="text-lg font-bold text-slate-900">
                      Invalid Records ({invalidRows.length})
                    </h2>
                  </div>
                  <button
                    onClick={downloadErrors}
                    className="flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded font-medium text-sm transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download Errors
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                          Row
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                          Errors
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {invalidRows.slice(0, 10).map((row, idx) => (
                        <tr
                          key={idx}
                          className="border-b border-slate-200 hover:bg-red-50"
                        >
                          <td className="px-6 py-3 text-sm text-slate-600">
                            {row.rowNumber}
                          </td>
                          <td className="px-6 py-3 text-sm text-slate-900">
                            {row.name}
                          </td>
                          <td className="px-6 py-3 text-sm text-slate-900">
                            {row.email}
                          </td>
                          <td className="px-6 py-3 text-sm">
                            <div className="space-y-1">
                              {row.errors.map((err, errIdx) => (
                                <p key={errIdx} className="text-red-600 text-xs">
                                  • {err}
                                </p>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {invalidRows.length > 10 && (
                  <div className="bg-slate-50 border-t border-slate-200 p-3 text-center text-sm text-slate-600">
                    ... and {invalidRows.length - 10} more invalid records
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 justify-end">
              <button
                onClick={reset}
                className="px-6 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors"
              >
                Import Another File
              </button>

              {validRows.length > 0 && (
                <button
                  onClick={insertData}
                  disabled={isInserting}
                  className="flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white rounded-lg font-medium transition-colors"
                >
                  {isInserting ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Inserting...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Insert {validRows.length} Valid Records
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Insert Result */}
            {insertResult && (
              <div
                className={`p-6 rounded-lg border ${
                  insertResult.success
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle
                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      insertResult.success ? 'text-green-600' : 'text-red-600'
                    }`}
                  />
                  <div>
                    <h3
                      className={`font-bold mb-2 ${
                        insertResult.success ? 'text-green-900' : 'text-red-900'
                      }`}
                    >
                      {insertResult.message}
                    </h3>
                    {insertResult.errors && insertResult.errors.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {insertResult.errors.map((err, idx) => (
                          <p
                            key={idx}
                            className={`text-sm ${
                              insertResult.success ? 'text-green-700' : 'text-red-700'
                            }`}
                          >
                            {err.message}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
