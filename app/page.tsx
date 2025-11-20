"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect, useState } from "react";
import { Project } from "@/lib/supabase";

export default function Home() {
  const { language } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      if (response.ok) {
        const data = await response.json();
        setProjects(data);
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
          <p className="mt-4 text-sm text-gray-600">Loading projects...</p>
        </div>
      </main>
    );
  }

  if (projects.length === 0) {
    return (
      <main className="min-h-screen pb-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No projects found</p>
        </div>
      </main>
    );
  }

  // Helper to get thumbnail versions of cover image
  const getThumbnailSrc = (coverImage: string) => {
    // Replace the extension with _thumb.extension
    return coverImage.replace(/\.(jpg|jpeg|png)$/i, (match, ext) => `_thumb.${ext}`);
  };

  const getWebPThumbnailSrc = (coverImage: string) => {
    // Replace the extension with _thumb.webp
    return coverImage.replace(/\.(jpg|jpeg|png)$/i, '_thumb.webp');
  };

  return (
    <main className="min-h-screen pb-20">
      <div className="max-w-[1920px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {projects.map((project, index) => {
            const thumbnailSrc = getThumbnailSrc(project.coverImage);
            const webpSrc = getWebPThumbnailSrc(project.coverImage);

            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group block relative"
                aria-label={`View project: ${language === "hr" ? (project.titleHr || project.title) : project.title}`}
              >
                <div className="aspect-[940/529] overflow-hidden relative">
                  {project.coverImage && (
                    <>
                      <picture>
                        <source
                          srcSet={webpSrc}
                          type="image/webp"
                        />
                        <img
                          src={thumbnailSrc}
                          alt=""
                          width={800}
                          height={450}
                          loading={index < 4 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          decoding="async"
                          className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
                        />
                      </picture>
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <h2 className="text-white text-xl md:text-2xl font-normal text-center px-6" aria-hidden="true">
                          {language === "hr" ? (project.titleHr || project.title) : project.title}
                        </h2>
                      </div>
                    </>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
