'use client';

import { useState } from 'react';
import { useTableData } from '@/hooks/useTableData';
import { getTableConfig } from '@/lib/schema/tableConfig';
import { resolveValue, formatColumnValue, formatSubEvent } from '@/lib/utils/valueResolver';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import { Trash2 } from 'lucide-react';

export default function DataDisplay({ tableName }) {
  const { data, relatedData, isLoading, error, refetch } = useTableData(tableName);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const config = getTableConfig(tableName);

  if (!config) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800 text-sm">Invalid table name: {tableName}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 flex justify-center items-center min-h-64">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin mb-3"></div>
          <p className="text-gray-600">Loading {config.displayName}...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800 text-sm font-medium">Error loading data</p>
        <p className="text-red-700 text-xs mt-1">{error}</p>
      </div>
    );
  }

  const getVisibleColumns = () => {
    return config.columns.filter((col) => !col.hidden);
  };

  const getCellValue = (record, column) => {
    const value = record[column.name];

    if (value === null || value === undefined) {
      return '-';
    }

    // Resolve FK values
    if (column.fk) {
      return resolveValue(value, column.fk, relatedData);
    }

    // Special formatting
    return formatColumnValue(value, column.name, tableName, relatedData);
  };

  const visibleColumns = getVisibleColumns();

  const handleDeleteClick = (record) => {
    setSelectedRecord(record);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    refetch();
  };

  if (data.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
        <p className="text-gray-600 text-sm">No {config.displayName.toLowerCase()} found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-gray-800">{config.displayName}</h2>
        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded">
          {data.length} record{data.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full text-sm">
          {/* Header */}
          <thead>
            <tr className="bg-gray-100 border-b border-gray-200">
              {visibleColumns.map((column) => (
                <th
                  key={column.name}
                  className="px-4 py-3 text-left font-semibold text-gray-700 whitespace-nowrap"
                >
                  {column.label}
                </th>
              ))}
              <th className="px-4 py-3 text-center font-semibold text-gray-700 whitespace-nowrap w-12">
                Action
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {data.map((record, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                {visibleColumns.map((column) => (
                  <td key={column.name} className="px-4 py-3 text-gray-700">
                    <div className="truncate max-w-xs" title={getCellValue(record, column)}>
                      {getCellValue(record, column)}
                    </div>
                  </td>
                ))}
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => handleDeleteClick(record)}
                    className="inline-flex items-center justify-center w-8 h-8 text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Delete record"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Modal */}
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        tableName={tableName}
        record={selectedRecord}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedRecord(null);
        }}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
