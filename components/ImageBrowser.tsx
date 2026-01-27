"use client";

import { useState, useEffect } from 'react';
import { FaCheck, FaSpinner } from 'react-icons/fa';

interface ImageFile {
  name: string;
  url: string;
  path: string;
  size: number;
  createdAt: string;
}

interface ImageBrowserProps {
  slug: string;
  selectedImage: string | null;
  onSelect: (imageUrl: string) => void;
}

export default function ImageBrowser({ slug, selectedImage, onSelect }: ImageBrowserProps) {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchImages();
  }, [slug]);

  const fetchImages = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/list-images?slug=${encodeURIComponent(slug)}`);

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to fetch images');
      }

      const data = await response.json();
      setImages(data.images || []);
    } catch (err) {
      console.error('[ImageBrowser] Error fetching images:', err);
      setError(err instanceof Error ? err.message : 'Failed to load images');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8 text-gray-500">
        <FaSpinner className="animate-spin mr-2" />
        Loading images...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded">
        <p className="font-medium">Error loading images</p>
        <p className="text-sm mt-1">{error}</p>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No images found in {slug}/slike/</p>
        <p className="text-sm mt-1">Upload some images first!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-600">
        {images.length} image{images.length !== 1 ? 's' : ''} available in {slug}/slike/
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-96 overflow-y-auto p-2 border border-gray-200 rounded">
        {images.map((image) => (
          <div
            key={image.path}
            onClick={() => onSelect(image.url)}
            className={`
              relative cursor-pointer border-2 rounded overflow-hidden
              transition-all hover:shadow-md
              ${selectedImage === image.url
                ? 'border-blue-500 ring-2 ring-blue-200'
                : 'border-gray-200 hover:border-gray-400'
              }
            `}
          >
            <div className="aspect-square bg-gray-100">
              <img
                src={image.url}
                alt={image.name}
                className="w-full h-full object-cover"
              />
            </div>

            {selectedImage === image.url && (
              <div className="absolute top-1 right-1 bg-blue-500 text-white rounded-full p-1">
                <FaCheck size={12} />
              </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white text-xs p-1.5 truncate">
              {image.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
