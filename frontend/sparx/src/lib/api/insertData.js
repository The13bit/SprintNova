import { supabase } from '../supabase';

/**
 * Generic function to insert data into Supabase
 * @param {string} tableName - Name of the table to insert into
 * @param {object} data - Data object to insert
 * @returns {Promise<object>} - Returns the inserted data or error
 */
export const insertData = async (tableName, data) => {
  try {
    const { data: insertedData, error } = await supabase
      .from(tableName)
      .insert([data])
      .select();

    if (error) {
      throw error;
    }

    return {
      success: true,
      data: insertedData,
      message: `${tableName} added successfully!`,
    };
  } catch (error) {
    console.error(`Error inserting into ${tableName}:`, error);
    return {
      success: false,
      error: error.message,
      message: error.message || `Failed to add ${tableName}`,
    };
  }
};
