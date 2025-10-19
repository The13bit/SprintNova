import { supabase } from '../supabase';

/**
 * Upload a file to Supabase storage
 * @param {File} file - The file to upload
 * @param {string} bucketName - The storage bucket name
 * @param {string} filePath - The path within the bucket
 * @returns {Promise<object>} - Returns the upload result or error
 */
export const uploadFile = async (file, bucketName, filePath) => {
  try {
    if (!file) {
      throw new Error('No file provided');
    }

    // Upload file to storage
    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
      });

    if (error) {
      throw error;
    }

    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from(bucketName)
      .getPublicUrl(filePath);

    return {
      success: true,
      path: data.path,
      publicUrl: publicUrlData.publicUrl,
      message: 'File uploaded successfully!',
    };
  } catch (error) {
    console.error(`Error uploading file to ${bucketName}:`, error);
    return {
      success: false,
      error: error.message,
      message: error.message || 'Failed to upload file',
    };
  }
};

/**
 * Generate a unique filename for storage
 * @param {string} prefix - Prefix for the filename
 * @returns {string} - Unique filename
 */
export const generateUniqueFilename = (prefix = 'file') => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}_${timestamp}_${random}`;
};
