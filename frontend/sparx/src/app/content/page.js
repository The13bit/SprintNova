'use client';

import { useEffect, useState } from 'react';
import {
  Upload,
  Loader,
  AlertCircle,
  CheckCircle,
  Trash2,
  Edit2,
  Eye,
  DownloadCloud,
} from 'lucide-react';
import Link from 'next/link';
import { useContent } from '@/hooks/useContent';

export default function ContentUploadPage() {
  const {
    content,
    isUploading,
    isLoading,
    error,
    success,
    uploadProgress,
    handleUploadAndSave,
    handleFetchContent,
    handleDeleteContent,
    clearError,
    clearSuccess,
  } = useContent();

  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [activeTab, setActiveTab] = useState('upload');
  const [editingId, setEditingId] = useState(null);

  // Load content on mount
  useEffect(() => {
    handleFetchContent();
  }, [handleFetchContent]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      clearError();
      setSelectedFile(null);
      setPreviewUrl(null);
      return;
    }

    setSelectedFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedFile) {
      return;
    }

    if (!description.trim()) {
      return;
    }

    const result = await handleUploadAndSave(selectedFile, description);

    if (result.success) {
      setDescription('');
      setSelectedFile(null);
      setPreviewUrl(null);
    }
  };

  const handleDelete = async (contentId) => {
    if (window.confirm('Are you sure you want to delete this content?')) {
      await handleDeleteContent(contentId);
    }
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
            ← Back to Analytics
          </Link>

          <h1 className="text-4xl font-bold text-white mb-2">Content Manager</h1>
          <p className="text-slate-300">Upload images and descriptions to highlights</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-3 mb-8 border-b border-slate-700">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'upload'
                ? 'border-blue-600 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <Upload className="w-4 h-4 inline mr-2" />
            Upload
          </button>
          <button
            onClick={() => {
              setActiveTab('gallery');
              handleFetchContent();
            }}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'gallery'
                ? 'border-blue-600 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <Eye className="w-4 h-4 inline mr-2" />
            Gallery ({content.length})
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-red-200 font-medium">Error</p>
              <p className="text-red-100 text-sm">{error}</p>
              <button
                onClick={clearError}
                className="text-red-300 hover:text-red-200 text-sm mt-2 underline"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-500 bg-opacity-20 border border-green-500 rounded-lg flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-green-200 font-medium">Success</p>
              <p className="text-green-100 text-sm">{success}</p>
            </div>
          </div>
        )}

        {/* Upload Tab */}
        {activeTab === 'upload' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upload Form */}
            <div className="bg-white rounded-lg border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Upload Content</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Image *
                  </label>

                  {!previewUrl ? (
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        id="file-input"
                        required
                      />
                      <label htmlFor="file-input" className="cursor-pointer block">
                        <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                        <p className="text-slate-700 font-medium">Click to upload or drag and drop</p>
                        <p className="text-slate-500 text-sm">PNG, JPG, GIF, WebP (max 5MB)</p>
                      </label>
                    </div>
                  ) : (
                    <div>
                      <div className="relative rounded-lg overflow-hidden mb-4 bg-slate-100">
                        <img
                          src={previewUrl}
                          alt="Preview"
                          className="w-full h-64 object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFile(null);
                          setPreviewUrl(null);
                        }}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                      >
                        Change Image
                      </button>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (error) clearError();
                    }}
                    placeholder="Enter a detailed description of the image..."
                    rows={6}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    {description.length} / 500 characters
                  </p>
                </div>

                {/* Upload Button */}
                <button
                  type="submit"
                  disabled={isUploading || !selectedFile || !description.trim()}
                  className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {isUploading ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Uploading ({uploadProgress.toFixed(0)}%)
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Upload Content
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Info Panel */}
            <div className="bg-white rounded-lg border border-slate-200 p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Upload Info</h3>

              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm font-semibold text-blue-900 mb-2">File Requirements</p>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>✓ Format: PNG, JPG, GIF, WebP</li>
                    <li>✓ Max size: 5 MB</li>
                    <li>✓ Recommended: 1920x1080px or larger</li>
                  </ul>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm font-semibold text-green-900 mb-2">Upload Process</p>
                  <ol className="text-sm text-green-700 space-y-1 list-decimal list-inside">
                    <li>Select an image file</li>
                    <li>Add a detailed description</li>
                    <li>Click upload to save</li>
                    <li>Image appears in gallery instantly</li>
                  </ol>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm font-semibold text-purple-900 mb-2">Storage</p>
                  <p className="text-sm text-purple-700">
                    All images are stored in the Supabase "highlights" bucket and linked to descriptions
                    in the content table.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader className="w-8 h-8 text-blue-400 animate-spin mr-3" />
                <p className="text-slate-300">Loading gallery...</p>
              </div>
            ) : content.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
                <Eye className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 font-medium">No content uploaded yet</p>
                <button
                  onClick={() => setActiveTab('upload')}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm mt-3 underline"
                >
                  Start uploading content
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {content.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    {/* Image */}
                    <div className="h-48 bg-slate-100 overflow-hidden">
                      <img
                        src={item.image_url}
                        alt={item.description}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <p className="text-slate-700 text-sm line-clamp-3 mb-3">
                        {item.description}
                      </p>

                      <p className="text-xs text-slate-500 mb-4">
                        {new Date(item.created_at).toLocaleDateString()}
                      </p>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => window.open(item.image_url, '_blank')}
                          className="flex-1 px-3 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded font-medium text-sm transition-colors flex items-center justify-center gap-1"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="flex-1 px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded font-medium text-sm transition-colors flex items-center justify-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
