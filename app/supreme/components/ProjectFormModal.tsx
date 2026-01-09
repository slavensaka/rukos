"use client";

import { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import RichTextEditor from '@/components/RichTextEditor';
import ImageUpload from '@/components/ImageUpload';
import { Project } from '@/lib/supabase';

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
    description: '',
    descriptionHr: '',
    category: '',
    year: new Date().getFullYear().toString(),
    client: '',
    featured: false,
    order: 1,
  });
  const [images, setImages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategory, setNewCategory] = useState('');

  // Fetch existing categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/projects');
        if (response.ok) {
          const projects = await response.json();
          const uniqueCategories = Array.from(
            new Set(projects.map((p: Project) => p.category).filter(Boolean))
          ) as string[];
          setCategories(uniqueCategories.sort());
        }
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        titleHr: project.titleHr || '',
        slug: project.slug,
        description: project.description || '',
        descriptionHr: project.descriptionHr || '',
        category: project.category || '',
        year: project.year || new Date().getFullYear().toString(),
        client: project.client || '',
        featured: project.featured,
        order: project.order,
      });
      const mediaArray = Array.isArray(project.media) ? project.media : [];
      setImages(mediaArray.length > 0 ? mediaArray : [project.coverImage]);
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

    if (images.length === 0) {
      setError('Please upload at least one image');
      return;
    }

    setSaving(true);

    try {
      const payload = {
        ...formData,
        coverImage: images[0],
        media: images,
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
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-4xl my-8 border border-gray-300"
        onClick={(e) => e.stopPropagation()}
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
              Slug (URL) *
            </label>
            <input
              type="text"
              id="slug"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              pattern="[a-z0-9\-]+"
              className="w-full px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors font-mono"
              placeholder="project-slug"
            />
            <p className="text-xs text-gray-500 mt-1">
              URL: /projects/{formData.slug}
            </p>
          </div>

          {/* Images */}
          <div>
            <label className="block text-sm mb-2">Images *</label>
            <ImageUpload
              images={images}
              onChange={setImages}
              slug={formData.slug || 'temp'}
              maxImages={10}
            />
            <p className="text-xs text-gray-500 mt-2">
              First image will be used as cover image
            </p>
          </div>

          {/* Description Croatian */}
          <div>
            <label htmlFor="descriptionHr" className="block text-sm mb-2">
              Description (Croatian)
            </label>
            <RichTextEditor
              content={formData.descriptionHr}
              onChange={(content) =>
                setFormData((prev) => ({ ...prev, descriptionHr: content }))
              }
              placeholder="Napišite opis projekta na hrvatskom..."
            />
          </div>

          {/* Description English */}
          <div>
            <label htmlFor="description" className="block text-sm mb-2">
              Description (English)
            </label>
            <RichTextEditor
              content={formData.description}
              onChange={(content) =>
                setFormData((prev) => ({ ...prev, description: content }))
              }
              placeholder="Write project description in English..."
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
              {showNewCategory ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
                    placeholder="Enter new category"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newCategory.trim()) {
                        setFormData((prev) => ({ ...prev, category: newCategory.trim() }));
                        setCategories((prev) => [...new Set([...prev, newCategory.trim()])].sort());
                        setNewCategory('');
                        setShowNewCategory(false);
                      }
                    }}
                    className="px-4 py-3 bg-black text-white text-sm hover:bg-gray-800 transition-colors"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNewCategory('');
                      setShowNewCategory(false);
                    }}
                    className="px-4 py-3 border border-gray-300 text-sm hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="flex-1 px-4 py-3 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
                  >
                    <option value="">Select category...</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setShowNewCategory(true)}
                    className="px-4 py-3 border border-gray-300 text-sm hover:bg-gray-100 transition-colors whitespace-nowrap"
                  >
                    + New
                  </button>
                </div>
              )}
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
