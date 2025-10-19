/**
 * useTableData Hook
 * Fetches table data and related data for FK resolution
 */

import { useState, useEffect } from 'react';
import { fetchData } from '@/lib/api/fetchData';
import { getTableConfig, getRelatedTables } from '@/lib/schema/tableConfig';

export function useTableData(tableName) {
  const [data, setData] = useState([]);
  const [relatedData, setRelatedData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const config = getTableConfig(tableName);

  useEffect(() => {
    if (!config) {
      setError('Invalid table name');
      setIsLoading(false);
      return;
    }

    const loadData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Fetch main table data
        const mainData = await fetchData(tableName, {
          orderBy: { column: config.primaryKey === 'id' ? 'id' : config.primaryKey[0], ascending: true },
        });
        setData(mainData);

        // Fetch all related tables for FK resolution
        const relatedTables = getRelatedTables(tableName);
        const relatedDataMap = {};

        for (const relatedTable of relatedTables) {
          const relatedConfig = getTableConfig(relatedTable);
          if (relatedConfig) {
            const relatedTableData = await fetchData(relatedTable, {
              orderBy: { column: 'id', ascending: true },
            });
            relatedDataMap[relatedTable] = relatedTableData;
          }
        }

        setRelatedData(relatedDataMap);
      } catch (err) {
        console.error('Error loading table data:', err);
        setError('Failed to load data');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [tableName, config]);

  const refetch = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const mainData = await fetchData(tableName, {
        orderBy: { column: config.primaryKey === 'id' ? 'id' : config.primaryKey[0], ascending: true },
      });
      setData(mainData);
    } catch (err) {
      console.error('Error refetching table data:', err);
      setError('Failed to refetch data');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    data,
    relatedData,
    isLoading,
    error,
    refetch,
  };
}
