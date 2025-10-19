import { useState, useCallback } from 'react';
import {
  uploadImageToHighlights,
  saveContent,
  uploadAndSaveContent,
  fetchAllContent,
  deleteContent,
  updateContent,
} from '../lib/api/contentApi';

/**
 * Hook for managing content uploads and storage
 * @returns {object} - Content management state and functions
 */
export const useContent = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [content, setContent] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Upload image only
  const handleUploadImage = useCallback(async (file) => {
    try {
      setError(null);
      setUploadProgress(0);
      setIsUploading(true);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) return 90;
          return prev + Math.random() * 30;
        });
      }, 200);

      const result = await uploadImageToHighlights(file);

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!result.success) {
        throw new Error(result.error);
      }

      setSuccess('Image uploaded successfully');
      setTimeout(() => setSuccess(null), 3000);

      return result;
    } catch (err) {
      const message = err.message || 'Failed to upload image';
      setError(message);
      return {
        success: false,
        error: message,
      };
    } finally {
      setIsUploading(false);
      setTimeout(() => setUploadProgress(0), 500);
    }
  }, []);

  // Save content (description + URL)
  const handleSaveContent = useCallback(async (description, imageUrl) => {
    try {
      setError(null);
      setIsUploading(true);

      const result = await saveContent(description, imageUrl);

      if (!result.success) {
        throw new Error(result.error);
      }

      setSuccess('Content saved successfully');
      setContent((prev) => [result.content, ...prev]);
      setTimeout(() => setSuccess(null), 3000);

      return result;
    } catch (err) {
      const message = err.message || 'Failed to save content';
      setError(message);
      return {
        success: false,
        error: message,
      };
    } finally {
      setIsUploading(false);
    }
  }, []);

  // Upload and save in one operation
  const handleUploadAndSave = useCallback(async (file, description) => {
    try {
      setError(null);
      setSuccess(null);
      setUploadProgress(0);
      setIsUploading(true);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) return 90;
          return prev + Math.random() * 20;
        });
      }, 150);

      const result = await uploadAndSaveContent(file, description);

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!result.success) {
        throw new Error(result.error);
      }

      setSuccess('Content uploaded and saved successfully');
      setContent((prev) => [result.content, ...prev]);
      setTimeout(() => setSuccess(null), 3000);

      return result;
    } catch (err) {
      const message = err.message || 'Failed to upload and save content';
      setError(message);
      return {
        success: false,
        error: message,
      };
    } finally {
      setIsUploading(false);
      setTimeout(() => setUploadProgress(0), 500);
    }
  }, []);

  // Fetch all content
  const handleFetchContent = useCallback(async () => {
    try {
      setError(null);
      setIsLoading(true);

      const result = await fetchAllContent();

      if (!result.success) {
        throw new Error(result.error);
      }

      setContent(result.content);

      return result;
    } catch (err) {
      const message = err.message || 'Failed to fetch content';
      setError(message);
      return {
        success: false,
        error: message,
        content: [],
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Delete content
  const handleDeleteContent = useCallback(async (contentId) => {
    try {
      setError(null);

      const result = await deleteContent(contentId);

      if (!result.success) {
        throw new Error(result.error);
      }

      setContent((prev) => prev.filter((item) => item.id !== contentId));
      setSuccess('Content deleted successfully');
      setTimeout(() => setSuccess(null), 3000);

      return result;
    } catch (err) {
      const message = err.message || 'Failed to delete content';
      setError(message);
      return {
        success: false,
        error: message,
      };
    }
  }, []);

  // Update content
  const handleUpdateContent = useCallback(async (contentId, description, imageUrl) => {
    try {
      setError(null);

      const result = await updateContent(contentId, description, imageUrl);

      if (!result.success) {
        throw new Error(result.error);
      }

      setContent((prev) =>
        prev.map((item) => (item.id === contentId ? result.content : item))
      );
      setSuccess('Content updated successfully');
      setTimeout(() => setSuccess(null), 3000);

      return result;
    } catch (err) {
      const message = err.message || 'Failed to update content';
      setError(message);
      return {
        success: false,
        error: message,
      };
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const clearSuccess = useCallback(() => {
    setSuccess(null);
  }, []);

  return {
    content,
    isUploading,
    isLoading,
    error,
    success,
    uploadProgress,
    handleUploadImage,
    handleSaveContent,
    handleUploadAndSave,
    handleFetchContent,
    handleDeleteContent,
    handleUpdateContent,
    clearError,
    clearSuccess,
  };
};
