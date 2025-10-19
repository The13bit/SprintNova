import { supabase } from "../supabase";

/**
 * Upload image to Supabase highlights bucket
 * @param {File} file - Image file to upload
 * @param {string} fileName - Optional custom file name
 * @returns {Promise<object>} - Upload result with URL and path
 */
export const uploadImageToHighlights = async (file, fileName = null) => {
  try {
    if (!file) {
      throw new Error('No file provided');
    }

    // Validate file type
    const validImageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!validImageTypes.includes(file.type)) {
      throw new Error('Invalid file type. Please upload a valid image (JPEG, PNG, GIF, WebP)');
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      throw new Error('File size exceeds 5MB limit');
    }

    // Generate unique file name
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 8);
    const extension = file.name.split('.').pop();
    const uniqueFileName = fileName || `${timestamp}-${randomString}.${extension}`;

    // Upload to highlights bucket
    const { data, error } = await supabase.storage
      .from('highlights')
      .upload(uniqueFileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      throw new Error(`Upload failed: ${error.message}`);
    }

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from('highlights').getPublicUrl(uniqueFileName);

    return {
      success: true,
      path: data.path,
      url: publicUrl,
      fileName: uniqueFileName,
    };
  } catch (error) {
    console.error('Error uploading image:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Save content (description + image URL) to database
 * @param {string} description - Content description
 * @param {string} imageUrl - URL of uploaded image
 * @returns {Promise<object>} - Saved content record
 */
export const saveContent = async (description, imageUrl) => {
  try {
    if (!description || !description.trim()) {
      throw new Error('Description is required');
    }

    if (!imageUrl) {
      throw new Error('Image URL is required');
    }

    const { data, error } = await supabase
      .from('content')
      .insert([
        {
          description: description.trim(),
          image_url: imageUrl,
        },
      ])
      .select();

    if (error) {
      throw new Error(`Failed to save content: ${error.message}`);
    }

    return {
      success: true,
      content: data?.[0] || null,
    };
  } catch (error) {
    console.error('Error saving content:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Upload image and save content in one operation
 * @param {File} file - Image file
 * @param {string} description - Content description
 * @returns {Promise<object>} - Complete result
 */
export const uploadAndSaveContent = async (file, description) => {
  try {
    // First, upload the image
    const uploadResult = await uploadImageToHighlights(file);

    if (!uploadResult.success) {
      throw new Error(uploadResult.error);
    }

    // Then, save the content with the image URL
    const saveResult = await saveContent(description, uploadResult.url);

    if (!saveResult.success) {
      throw new Error(saveResult.error);
    }

    return {
      success: true,
      content: saveResult.content,
      imageUrl: uploadResult.url,
      imagePath: uploadResult.path,
    };
  } catch (error) {
    console.error('Error uploading and saving content:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Fetch all content from database
 * @returns {Promise<array>} - Array of content records
 */
export const fetchAllContent = async () => {
  try {
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch content: ${error.message}`);
    }

    return {
      success: true,
      content: data || [],
    };
  } catch (error) {
    console.error('Error fetching content:', error);
    return {
      success: false,
      error: error.message,
      content: [],
    };
  }
};

/**
 * Delete content by ID
 * @param {number} contentId - ID of content to delete
 * @returns {Promise<object>} - Result of deletion
 */
export const deleteContent = async (contentId) => {
  try {
    if (!contentId) {
      throw new Error('Content ID is required');
    }

    const { error } = await supabase
      .from('content')
      .delete()
      .eq('id', contentId);

    if (error) {
      throw new Error(`Failed to delete content: ${error.message}`);
    }

    return {
      success: true,
      message: 'Content deleted successfully',
    };
  } catch (error) {
    console.error('Error deleting content:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

/**
 * Update content
 * @param {number} contentId - ID of content to update
 * @param {string} description - Updated description
 * @param {string} imageUrl - Updated image URL (optional)
 * @returns {Promise<object>} - Updated content record
 */
export const updateContent = async (contentId, description, imageUrl = null) => {
  try {
    if (!contentId) {
      throw new Error('Content ID is required');
    }

    const updateData = {};
    if (description) updateData.description = description.trim();
    if (imageUrl) updateData.image_url = imageUrl;

    if (Object.keys(updateData).length === 0) {
      throw new Error('No fields to update');
    }

    const { data, error } = await supabase
      .from('content')
      .update(updateData)
      .eq('id', contentId)
      .select();

    if (error) {
      throw new Error(`Failed to update content: ${error.message}`);
    }

    return {
      success: true,
      content: data?.[0] || null,
    };
  } catch (error) {
    console.error('Error updating content:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};
