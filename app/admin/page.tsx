"use client";

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaSignOutAlt,
  FaStar,
  FaRegStar,
  FaArchive,
  FaUndo,
} from 'react-icons/fa';
import ProjectFormModal from './components/ProjectFormModal';
import { Project } from '@/lib/supabase';
import { getImageUrl } from '@/lib/images';

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showArchived, setShowArchived] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchProjects();
  }, [showArchived]);

  useEffect(() => {
    let filtered = projects;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.titleHr?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.client?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
  }, [searchQuery, selectedCategory, projects]);

  const fetchProjects = async () => {
    try {
      const url = showArchived
        ? '/api/projects?archived=true'
        : '/api/projects?includeArchived=true';
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setProjects(data);
        setFilteredProjects(data);
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      router.refresh();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleArchive = async (id: string, currentArchived: boolean) => {
    const action = currentArchived ? 'unarchive' : 'archive';

    try {
      const response = await fetch(`/api/projects/${id}/archive`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ archived: !currentArchived }),
      });

      if (response.ok) {
        fetchProjects();
      } else {
        alert(`Failed to ${action} project`);
      }
    } catch (error) {
      alert(`Failed to ${action} project`);
      console.error(error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this project? This cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchProjects();
      } else {
        alert('Failed to delete project');
      }
    } catch (error) {
      alert('Failed to delete project');
      console.error(error);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingProject(null);
    fetchProjects();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
          <p className="mt-4 text-sm text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-300 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-normal">Supreme Admin Panel</h1>
              <p className="text-sm text-gray-600">Studio Rukovanjski</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-sm hover:bg-gray-100 transition-colors"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Actions Bar */}
        <div className="bg-white border border-gray-300 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 w-full md:w-auto">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-gray-500 transition-colors"
              />
            </div>
            <button
              onClick={handleAddNew}
              className="flex items-center gap-2 px-6 py-2 bg-black text-white text-sm hover:bg-gray-800 transition-colors whitespace-nowrap"
            >
              <FaPlus />
              Add New Project
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="bg-white border border-gray-300 p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-600 font-medium">Filter by Category:</span>
              <span className="text-gray-400">
                ({filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'})
              </span>
            </div>
            <button
              onClick={() => setShowArchived(!showArchived)}
              className={`flex items-center gap-2 px-4 py-2 text-sm border transition-colors ${
                showArchived
                  ? 'bg-orange-500 text-white border-orange-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
              }`}
            >
              <FaArchive />
              {showArchived ? 'Show Active' : 'Show Archived'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 text-sm border transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
              }`}
            >
              All Projects ({projects.length})
            </button>
            {Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))
              .sort()
              .map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category as string)}
                  className={`px-4 py-2 text-sm border transition-colors ${
                    selectedCategory === category
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  {category} ({projects.filter((p) => p.category === category).length})
                </button>
              ))}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-gray-300 p-12 text-center">
            <p className="text-gray-600 mb-4">No projects found</p>
            <button
              onClick={handleAddNew}
              className="inline-flex items-center gap-2 px-6 py-2 bg-black text-white text-sm hover:bg-gray-800 transition-colors"
            >
              <FaPlus />
              Add Your First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`bg-white border overflow-hidden group hover:shadow-lg transition-shadow ${
                  project.archived ? 'border-orange-300 opacity-75' : 'border-gray-300'
                }`}
              >
                {/* Project Image */}
                <div
                  className="aspect-[4/3] bg-gray-100 relative overflow-hidden cursor-pointer"
                  onClick={() => handleEdit(project)}
                >
                  <img
                    src={getImageUrl(project.coverImage)}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {project.archived && (
                    <>
                      <div className="absolute inset-0 bg-black opacity-50"></div>
                      <div className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 text-xs font-medium z-10">
                        ARCHIVED
                      </div>
                    </>
                  )}
                  {project.featured && (
                    <div className="absolute top-3 right-3 bg-yellow-400 text-black p-2 rounded-full z-10">
                      <FaStar />
                    </div>
                  )}
                </div>

                {/* Project Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-normal text-lg mb-1">{project.title}</h3>
                      {project.titleHr && (
                        <p className="text-sm text-gray-600">{project.titleHr}</p>
                      )}
                    </div>
                  </div>

                  {project.client && (
                    <p className="text-sm text-gray-600 mb-2">
                      Client: {project.client}
                    </p>
                  )}

                  {project.year && (
                    <p className="text-sm text-gray-600 mb-2">Year: {project.year}</p>
                  )}

                  {project.category && (
                    <div className="inline-block px-2 py-1 bg-gray-100 text-xs mb-3">
                      {project.category}
                    </div>
                  )}

                  <div className="text-xs text-gray-400 mb-3">
                    Order: {project.order} • Slug: {project.slug}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(project)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-sm hover:bg-gray-100 transition-colors"
                    >
                      <FaEdit />
                      Edit
                    </button>
                    <button
                      onClick={() => handleArchive(project.id, project.archived)}
                      className={`flex items-center justify-center gap-2 px-4 py-2 border text-sm transition-colors ${
                        project.archived
                          ? 'border-green-300 text-green-600 hover:bg-green-50'
                          : 'border-orange-300 text-orange-600 hover:bg-orange-50'
                      }`}
                      title={project.archived ? 'Unarchive' : 'Archive'}
                    >
                      {project.archived ? <FaUndo /> : <FaArchive />}
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="flex items-center justify-center gap-2 px-4 py-2 border border-red-300 text-red-600 text-sm hover:bg-red-50 transition-colors"
                      title={project.archived ? 'Permanently delete' : 'Delete project'}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Project Form Modal */}
      {isModalOpen && (
        <ProjectFormModal
          project={editingProject}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}
