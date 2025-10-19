import { supabase } from '../supabase';

/**
 * Generic function to fetch data from Supabase
 * @param {string} tableName - Name of the table to fetch from
 * @param {object} options - Additional options like filters, sorting, etc.
 * @returns {Promise<array>} - Returns array of records or empty array on error
 */
export const fetchData = async (tableName, options = {}) => {
  try {
    let query = supabase.from(tableName).select(options.select || '*');

    // Apply filters if provided
    if (options.filters) {
      Object.entries(options.filters).forEach(([key, value]) => {
        query = query.eq(key, value);
      });
    }

    // Apply ordering if provided
    if (options.orderBy) {
      query = query.order(options.orderBy.column, {
        ascending: options.orderBy.ascending !== false,
      });
    }

    // Apply limit if provided
    if (options.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      throw error;
    }

    return data || [];
  } catch (error) {
    console.error(`Error fetching from ${tableName}:`, error);
    return [];
  }
};
