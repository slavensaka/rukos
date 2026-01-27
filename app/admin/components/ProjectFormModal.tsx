"use client";

import { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import ContentBuilder from '@/components/ContentBuilder';
import ImageUpload from '@/components/ImageUpload';
import { Project, ContentBlock } from '@/lib/supabase';
import { sanitizeImageUrl } from '@/lib/images';

interface ProjectFormModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectFormModal({
  project,
  onClose,
}: ProjectFormModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    titleHr: '',
    slug: '',
    category: '',
    year: new Date().getFullYear().toString(),
    client: '',
    featured: false,
    order: 1,
  });
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([]);
  const [coverImage, setCoverImage] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        titleHr: project.titleHr || '',
        slug: project.slug,
        category: project.category || '',
        year: project.year || new Date().getFullYear().toString(),
        client: project.client || '',
        featured: project.featured,
        order: project.order,
      });
      setCoverImage(project.coverImage);

      // Load content blocks or convert old format
      if (project.contentBlocks && project.contentBlocks.length > 0) {
        setContentBlocks(project.contentBlocks);
      } else {
        // Convert old format (description + media) to content blocks
        const blocks: ContentBlock[] = [];

        // Add description as first text block if exists
        if (project.description) {
          blocks.push({
            id: `block-desc-${Date.now()}`,
            type: 'text',
            content: project.description,
            contentHr: project.descriptionHr || '',
          });
        }

        // Add media as image blocks
        if (project.media && Array.isArray(project.media)) {
          project.media.forEach((url, index) => {
            blocks.push({
              id: `block-img-${index}-${Date.now()}`,
              type: 'image',
              content: url,
            });
          });
        }

        setContentBlocks(blocks);
      }
    }
  }, [project]);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Auto-generate slug from title
    if (name === 'title' && !project) {
      setFormData((prev) => ({
        ...prev,
        slug: generateSlug(value),
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!coverImage) {
      setError('Please upload a cover image');
      return;
    }

    if (contentBlocks.length === 0) {
      setError('Please add at least one content block');
      return;
    }

    setSaving(true);

    try {
      // Sanitize coverImage URL (remove any HTML tags)
      const sanitizedCoverImage = sanitizeImageUrl(coverImage);

      // Sanitize all content blocks
      const sanitizedContentBlocks = contentBlocks.map(block => {
        if (block.type === 'image') {
          return {
            ...block,
            content: sanitizeImageUrl(block.content),
          };
        }
        return block;
      });

      // Extract all images from content blocks for media array
      const mediaImages = sanitizedContentBlocks
        .filter(block => block.type === 'image' && block.content)
        .map(block => block.content);

      const payload = {
        ...formData,
        coverImage: sanitizedCoverImage,
        media: mediaImages,
        contentBlocks: sanitizedContentBlocks,
      };

      const url = project ? `/api/projects/${project.id}` : '/api/projects';
      const method = project ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        onClose();
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to save project');
      }
    } catch (err) {
      setError('Failed to save project');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/50 flex items-start justify-center p-4"
    >
      <div
        className="bg-white w-full max-w-4xl my-8 border border-gray-300"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-300">
          <h2 className="text-xl font-normal">
            {project ? 'Edit Project' : 'Add New Project'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 transition-colors"
          >
            <FaTimes />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-3">
              {error}
            </div>
          )}

          {/* Title Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="title" className="block text-sm mb-2">
                Title (English) *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="titleHr" className="block text-sm mb-2">
                Title (Croatian)
              </label>
              <input
                type="text"
                id="titleHr"
                name="titleHr"
                value={formData.titleHr}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
              />
            </div>
          </div>

          {/* Slug */}
          <div>
            <label htmlFor="slug" className="block text-sm mb-2">
              Slug (URL) * {project && <span className="text-orange-600">(Cannot be changed)</span>}
            </label>
            <input
              type="text"
              id="slug"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              pattern="[a-z0-9\-]+"
              disabled={!!project}
              className={`w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors font-mono ${
                project ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
              placeholder="project-slug"
            />
            <p className="text-xs text-gray-500 mt-1">
              URL: /projects/{formData.slug}
              {project && <span className="text-orange-600 block mt-1">⚠️ Slug is based on directory structure and cannot be modified after creation</span>}
            </p>
          </div>

          {/* Cover Image */}
          <div>
            <label className="block text-sm mb-2">Cover Image *</label>
            <ImageUpload
              images={coverImage ? [sanitizeImageUrl(coverImage)] : []}
              onChange={(images) => {
                const sanitizedUrl = sanitizeImageUrl(images[0] || '');
                setCoverImage(sanitizedUrl);
              }}
              slug={formData.slug || 'temp'}
              maxImages={1}
            />
            <p className="text-xs text-gray-500 mt-2">
              This image will be used as the thumbnail on the projects page
            </p>
          </div>

          {/* Content Blocks */}
          <div>
            <label className="block text-sm mb-2 font-medium">
              Content Blocks (Images & Text) *
            </label>
            <p className="text-xs text-gray-500 mb-3">
              Build your project content by adding image and text blocks. Arrange them in any order to create your desired layout.
            </p>
            <ContentBuilder
              blocks={contentBlocks}
              onChange={setContentBlocks}
              slug={formData.slug || 'temp'}
            />
          </div>

          {/* Meta Fields */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="client" className="block text-sm mb-2">
                Client Name
              </label>
              <input
                type="text"
                id="client"
                name="client"
                value={formData.client}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="year" className="block text-sm mb-2">
                Year
              </label>
              <input
                type="text"
                id="year"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm mb-2">
                Category
              </label>
              <input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
                placeholder="e.g., Branding, Packaging"
              />
            </div>
          </div>

          {/* Order & Featured */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="order" className="block text-sm mb-2">
                Display Order
              </label>
              <input
                type="number"
                id="order"
                name="order"
                value={formData.order}
                onChange={handleChange}
                min="1"
                className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
              />
              <p className="text-xs text-gray-500 mt-1">
                Lower numbers appear first (starts from 1)
              </p>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                  className="w-5 h-5"
                />
                <span className="text-sm">Featured Project</span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4 border-t border-gray-300">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-sm hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 px-6 py-3 bg-black text-white text-sm hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : project ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
