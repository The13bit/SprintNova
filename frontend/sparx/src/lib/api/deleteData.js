/**
 * Delete Data API
 * Handles record deletion with cascade impact detection
 */

import { supabase } from '@/lib/supabase';
import { getTableConfig, getTablesReferencingTable } from '@/lib/schema/tableConfig';

/**
 * Detect what records would be deleted if we delete a record
 * Recursively builds a cascade tree
 */
export async function detectCascadeImpact(tableName, whereClause) {
  const config = getTableConfig(tableName);
  if (!config) {
    return { success: false, message: 'Invalid table name' };
  }

  try {
    const cascadeTree = {};
    const totalCounts = {};

    // Get the primary key(s) for where clause
    const pkValue = Array.isArray(config.primaryKey)
      ? config.primaryKey.map((pk) => whereClause[pk])
      : whereClause[config.primaryKey];

    // Query for direct dependents
    const referencingTables = getTablesReferencingTable(tableName);

    for (const ref of referencingTables) {
      const dependentRecords = await queryDependents(tableName, ref.table, ref.column, whereClause);

      if (dependentRecords.length > 0) {
        cascadeTree[ref.table] = {
          count: dependentRecords.length,
          displayName: ref.displayName,
          records: dependentRecords,
          cascades: [],
        };

        totalCounts[ref.table] = dependentRecords.length;

        // Recursively check cascades for each dependent
        for (const depRecord of dependentRecords) {
          const depConfig = getTableConfig(ref.table);
          const depWhere = Array.isArray(depConfig.primaryKey)
            ? Object.fromEntries(depConfig.primaryKey.map((pk) => [pk, depRecord[pk]]))
            : { [depConfig.primaryKey]: depRecord[depConfig.primaryKey] };

          const subCascade = await detectCascadeImpact(ref.table, depWhere);
          if (subCascade.cascadeTree && Object.keys(subCascade.cascadeTree).length > 0) {
            cascadeTree[ref.table].cascades.push(subCascade.cascadeTree);
            // Add sub-cascade counts
            Object.entries(subCascade.totalCounts).forEach(([table, count]) => {
              totalCounts[table] = (totalCounts[table] || 0) + count;
            });
          }
        }
      }
    }

    return {
      success: true,
      cascadeTree,
      totalCounts,
      totalRecordsAffected: Object.values(totalCounts).reduce((sum, count) => sum + count, 0),
    };
  } catch (error) {
    console.error('Error detecting cascade impact:', error);
    return {
      success: false,
      message: 'Failed to detect cascade impact',
      error: error.message,
    };
  }
}

/**
 * Query for records in a table that reference the given record
 */
async function queryDependents(referencedTable, dependentTable, columnName, whereClause) {
  try {
    const config = getTableConfig(referencedTable);
    const pkValue = Array.isArray(config.primaryKey)
      ? config.primaryKey.map((pk) => whereClause[pk])
      : whereClause[config.primaryKey];

    // Build filter for dependent table
    let query = supabase.from(dependentTable).select('*');

    if (Array.isArray(pkValue)) {
      // Composite key - match all values
      config.primaryKey.forEach((pk, idx) => {
        query = query.eq(columnName, pkValue[idx]);
      });
    } else {
      query = query.eq(columnName, pkValue);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error querying dependents:', error);
    return [];
  }
}

/**
 * Delete a record from the database
 * Cascade deletes are handled by database constraints
 */
export async function deleteData(tableName, whereClause) {
  const config = getTableConfig(tableName);
  if (!config) {
    return { success: false, message: 'Invalid table name' };
  }

  try {
    // Build the delete query
    let query = supabase.from(tableName).delete();

    // Apply where conditions
    if (Array.isArray(config.primaryKey)) {
      // Composite key
      config.primaryKey.forEach((pk) => {
        query = query.eq(pk, whereClause[pk]);
      });
    } else {
      // Single key
      query = query.eq(config.primaryKey, whereClause[config.primaryKey]);
    }

    const { error, count } = await query;

    if (error) {
      throw error;
    }

    return {
      success: true,
      deletedCount: count || 0,
      message: `Successfully deleted ${count || 1} record(s) from ${config.displayName}`,
    };
  } catch (error) {
    console.error('Error deleting data:', error);
    return {
      success: false,
      message: `Failed to delete from ${config.displayName}`,
      error: error.message,
    };
  }
}

/**
 * Get cascade impact summary for display
 * Formats the cascade tree into user-friendly text
 */
export function formatCascadeImpact(cascadeTree, depth = 0) {
  const lines = [];
  const indent = '  '.repeat(depth);

  Object.entries(cascadeTree).forEach(([, impact]) => {
    lines.push(`${indent}• ${impact.count} ${impact.displayName}`);

    if (impact.cascades && impact.cascades.length > 0) {
      impact.cascades.forEach((cascade) => {
        const subLines = formatCascadeImpact(cascade, depth + 1);
        lines.push(...subLines);
      });
    }
  });

  return lines;
}
