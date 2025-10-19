'use client';

import { useState } from 'react';
import { deleteData, detectCascadeImpact, formatCascadeImpact } from '@/lib/api/deleteData';
import { getTableConfig } from '@/lib/schema/tableConfig';

export default function DeleteConfirmationModal({ isOpen, tableName, record, onClose, onConfirm }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [cascadeInfo, setCascadeInfo] = useState(null);
  const [loadingCascade, setLoadingCascade] = useState(false);

  const config = getTableConfig(tableName);

  if (!isOpen || !config) return null;

  // Load cascade information when modal opens
  const loadCascadeInfo = async () => {
    if (cascadeInfo) return; // Already loaded

    setLoadingCascade(true);
    try {
      const result = await detectCascadeImpact(tableName, record);
      setCascadeInfo(result);
    } catch (error) {
      console.error('Error loading cascade info:', error);
      setCascadeInfo({ totalRecordsAffected: 0, cascadeTree: {} });
    } finally {
      setLoadingCascade(false);
    }
  };

  // Load cascade info when modal opens
  if (isOpen && !cascadeInfo && !loadingCascade) {
    loadCascadeInfo();
  }

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const result = await deleteData(tableName, record);

      if (result.success) {
        onConfirm();
        onClose();
      } else {
        alert(`Error: ${result.message}`);
      }
    } catch (error) {
      console.error('Error deleting record:', error);
      alert('Failed to delete record');
    } finally {
      setIsDeleting(false);
    }
  };

  const getRecordDisplayName = () => {
    // Try common name fields
    const nameFields = ['name', 'full_name', 'winner_name', 'code'];
    for (const field of nameFields) {
      if (record[field]) {
        return record[field];
      }
    }

    // Fallback to ID
    if (Array.isArray(config.primaryKey)) {
      return config.primaryKey.map((pk) => `${pk}: ${record[pk]}`).join(', ');
    }
    return `ID: ${record[config.primaryKey]}`;
  };

  const renderCascadeTree = (tree, depth = 0) => {
    if (!tree || Object.keys(tree).length === 0) {
      return (
        <div className="text-green-700 text-sm">
          ✓ No related records will be affected
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {Object.entries(tree).map(([tableName, impact]) => (
          <div key={tableName} style={{ marginLeft: `${depth * 1.5}rem` }}>
            <div className={`text-sm font-medium ${depth === 0 ? 'text-red-700' : 'text-orange-700'}`}>
              • {impact.count} {impact.displayName}
            </div>
            {impact.cascades && impact.cascades.length > 0 && (
              <div className="space-y-1">
                {impact.cascades.map((cascade, idx) => (
                  <div key={idx}>{renderCascadeTree(cascade, depth + 1)}</div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4">
        {/* Header */}
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-bold text-gray-800">Delete Confirmation</h2>
        </div>

        {/* Content */}
        <div className="px-6 py-4 space-y-4">
          {/* Record info */}
          <div>
            <p className="text-sm text-gray-600 mb-2">
              Are you sure you want to delete this record?
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded p-3">
              <p className="font-medium text-gray-800">{getRecordDisplayName()}</p>
              <p className="text-xs text-gray-500 mt-1">{config.displayName}</p>
            </div>
          </div>

          {/* Cascade impact */}
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">Impact:</p>
            {loadingCascade ? (
              <div className="text-sm text-gray-500">Loading cascade information...</div>
            ) : cascadeInfo ? (
              <div className="bg-blue-50 border border-blue-200 rounded p-3 space-y-2">
                {cascadeInfo.totalRecordsAffected > 0 ? (
                  <>
                    <div className="text-sm font-medium text-blue-900 flex items-start">
                      <span className="text-lg mr-2">⚠️</span>
                      <span>
                        This will delete <strong>{cascadeInfo.totalRecordsAffected}</strong> total
                        records
                      </span>
                    </div>
                    <div className="ml-7 space-y-1">
                      {renderCascadeTree(cascadeInfo.cascadeTree)}
                    </div>
                  </>
                ) : (
                  <div className="text-sm text-green-700 flex items-center">
                    <span className="mr-2">✓</span>
                    <span>No related records will be affected</span>
                  </div>
                )}
              </div>
            ) : null}
          </div>

          {/* Warning */}
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
            <p className="text-xs text-yellow-800">
              <strong>⚠️ This action cannot be undone.</strong> Please make sure you want to delete
              this record and all its related data.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t px-6 py-3 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 text-sm font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="px-4 py-2 text-white bg-red-600 rounded hover:bg-red-700 disabled:opacity-50 text-sm font-medium transition-colors flex items-center gap-2"
          >
            {isDeleting ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Deleting...
              </>
            ) : (
              'Delete'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
