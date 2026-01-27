"use client";

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FaUpload, FaTimes, FaImage, FaCloudUploadAlt, FaFolderOpen } from 'react-icons/fa';
import { getImageUrl } from '@/lib/images';
import ImageBrowser from './ImageBrowser';

interface ImageUploadProps {
  images: string[];
  onChange: (images: string[]) => void;
  slug: string;
  maxImages?: number;
}

type TabType = 'upload' | 'browse';

export default function ImageUpload({
  images,
  onChange,
  slug,
  maxImages = 10,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('upload');

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (images.length + acceptedFiles.length > maxImages) {
        setError(`Maximum ${maxImages} images allowed`);
        return;
      }

      setError('');
      setUploading(true);

      try {
        console.log('[ImageUpload] Starting upload for', acceptedFiles.length, 'files');

        const uploadPromises = acceptedFiles.map(async (file) => {
          console.log('[ImageUpload] Uploading:', file.name, file.size, 'bytes');

          const formData = new FormData();
          formData.append('file', file);
          formData.append('slug', slug);

          const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
          });

          console.log('[ImageUpload] Response status:', response.status);

          if (!response.ok) {
            const errorData = await response.json();
            console.error('[ImageUpload] Upload failed:', errorData);
            throw new Error(errorData.error || errorData.details || 'Upload failed');
          }

          const data = await response.json();
          console.log('[ImageUpload] Upload successful:', data.url);
          return data.url;
        });

        const uploadedUrls = await Promise.all(uploadPromises);
        console.log('[ImageUpload] All uploads complete:', uploadedUrls);
        const newImages = [...images, ...uploadedUrls];
        console.log('[ImageUpload] Calling onChange with:', newImages);
        onChange(newImages);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to upload images';
        setError(errorMessage);
        console.error('[ImageUpload] Error:', err);
      } finally {
        setUploading(false);
      }
    },
    [images, onChange, slug, maxImages]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
    },
    multiple: true,
    disabled: uploading || images.length >= maxImages,
  });

  const removeImage = async (index: number) => {
    const imageToRemove = images[index];

    // Call API to delete the physical file
    try {
      await fetch('/api/delete-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageUrl: imageToRemove }),
      });
    } catch (err) {
      console.error('Failed to delete image file:', err);
      // Continue anyway to remove from UI
    }

    const newImages = images.filter((_, i) => i !== index);
    onChange(newImages);
  };

  const handleBrowserSelect = (imageUrl: string) => {
    console.log('[ImageUpload] handleBrowserSelect called with:', imageUrl);
    console.log('[ImageUpload] Current images:', images);
    console.log('[ImageUpload] maxImages:', maxImages);

    if (maxImages === 1) {
      // Single image mode - replace
      console.log('[ImageUpload] Single image mode - replacing with:', imageUrl);
      onChange([imageUrl]);
    } else {
      // Multiple image mode - add if not already present and under limit
      if (!images.includes(imageUrl)) {
        if (images.length < maxImages) {
          console.log('[ImageUpload] Adding image to array:', imageUrl);
          onChange([...images, imageUrl]);
        } else {
          setError(`Maximum ${maxImages} images allowed`);
        }
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200">
        <button
          type="button"
          onClick={() => setActiveTab('upload')}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 transition-colors ${
            activeTab === 'upload'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          <FaCloudUploadAlt />
          Upload New
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('browse')}
          className={`flex items-center gap-2 px-4 py-2 border-b-2 transition-colors ${
            activeTab === 'browse'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          <FaFolderOpen />
          Select Existing
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'upload' ? (
        <>
          {/* Upload Zone */}
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            } ${uploading || images.length >= maxImages ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <input {...getInputProps()} />
            <FaUpload className="mx-auto text-4xl text-gray-400 mb-4" />
            {uploading ? (
              <p className="text-sm text-gray-600">Uploading...</p>
            ) : isDragActive ? (
              <p className="text-sm text-blue-600">Drop images here...</p>
            ) : (
              <div>
                <p className="text-sm text-gray-600 mb-2">
                  Drag & drop images here, or click to select
                </p>
                <p className="text-xs text-gray-400">
                  {images.length}/{maxImages} images uploaded
                </p>
              </div>
            )}
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-2 rounded">
              {error}
            </div>
          )}
        </>
      ) : (
        <>
          {/* Browse Existing Images */}
          <ImageBrowser
            slug={slug}
            selectedImage={images.length > 0 ? images[0] : null}
            onSelect={handleBrowserSelect}
          />

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-2 rounded">
              {error}
            </div>
          )}
        </>
      )}

      {/* Image Preview Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((imageUrl, index) => (
            <div
              key={index}
              className="relative group aspect-square border border-gray-300 rounded overflow-hidden bg-gray-100"
            >
              <img
                src={getImageUrl(imageUrl)}
                alt={`Upload ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                title="Remove image"
              >
                <FaTimes />
              </button>
              {index === 0 && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-2 text-center">
                  Cover Image
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {images.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <FaImage className="mx-auto text-6xl mb-4" />
          <p className="text-sm">No images uploaded yet</p>
        </div>
      )}
    </div>
  );
}
