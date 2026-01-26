"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { notFound } from "next/navigation";
import { use, useEffect, useState } from "react";
import { Project } from "@/lib/supabase";
import { getImageUrl } from "@/lib/images";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const { language } = useLanguage();
  const [project, setProject] = useState<Project | null>(null);
  const [prevProject, setPrevProject] = useState<Project | null>(null);
  const [nextProject, setNextProject] = useState<Project | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    fetchProject();
  }, [resolvedParams.slug]);

  const fetchProject = async () => {
    try {
      const response = await fetch('/api/projects');
      if (response.ok) {
        const projects: Project[] = await response.json();
        const projectIndex = projects.findIndex((p) => p.slug === resolvedParams.slug);

        if (projectIndex === -1) {
          notFound();
          return;
        }

        const currentProject = projects[projectIndex];
        setProject(currentProject);
        setPrevProject(projectIndex > 0 ? projects[projectIndex - 1] : null);
        setNextProject(projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null);

        // Get related projects (same category or random 3 projects)
        let related = projects.filter(
          (p) => p.id !== currentProject.id && p.category === currentProject.category
        );

        if (related.length < 3) {
          // If not enough same-category projects, add random projects
          const otherProjects = projects.filter((p) => p.id !== currentProject.id && !related.includes(p));
          related = [...related, ...otherProjects];
        }

        // Shuffle and take 3
        setRelatedProjects(related.sort(() => Math.random() - 0.5).slice(0, 3));
      }
    } catch (error) {
      console.error('Failed to fetch project:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
          <p className="mt-4 text-sm text-gray-600">Loading project...</p>
        </div>
      </main>
    );
  }

  if (!project) {
    notFound();
    return null;
  }

  const mediaArray = Array.isArray(project.media) ? project.media : [];

  // Get images for lightbox from content blocks or fallback to media array
  const imageSlides = project.contentBlocks && project.contentBlocks.length > 0
    ? project.contentBlocks
        .filter((block) => block.type === 'image' && !block.content.endsWith(".mp4") && !block.content.endsWith(".webm"))
        .map((block) => ({ src: getImageUrl(block.content) }))
    : mediaArray
        .filter((url) => !url.endsWith(".mp4") && !url.endsWith(".webm"))
        .map((src) => ({ src: getImageUrl(src) }));

  const handleImageClick = (index: number) => {
    const imageIndex = mediaArray
      .slice(0, index + 1)
      .filter((url) => !url.endsWith(".mp4") && !url.endsWith(".webm"))
      .length - 1;
    setLightboxIndex(imageIndex);
    setLightboxOpen(true);
  };

  return (
    <main className="min-h-screen pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 mt-2 md:mb-16 md:mt-0 max-w-2xl mx-auto">
            <h1 className="text-xl md:text-2xl font-normal text-center">
              {language === "hr" ? (project.titleHr || project.title) : project.title}
            </h1>
            {(project.description || project.descriptionHr) && (
              <p className="text-sm md:text-base text-gray-600 text-center mt-2">
                {language === "hr" ? (project.descriptionHr || project.description) : project.description}
              </p>
            )}
          </div>

          {/* Content Blocks */}
          <div className="space-y-6">
            {project.contentBlocks && project.contentBlocks.length > 0 ? (
              project.contentBlocks.map((block, index) => {
                // Find the index of the first image block
                const firstImageIndex = project.contentBlocks!.findIndex(b => b.type === 'image');
                const isFirstImage = block.type === 'image' && index === firstImageIndex;

                return (
                  <div key={block.id || index}>
                    {block.type === 'image' ? (
                      <div>
                        {block.content.endsWith(".mp4") || block.content.endsWith(".webm") ? (
                          <video
                            src={getImageUrl(block.content)}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full"
                          />
                        ) : (
                          <img
                            src={getImageUrl(block.content)}
                            alt={`${language === "hr" ? (project.titleHr || project.title) : project.title} - ${index + 1}`}
                            width={1920}
                            height={1080}
                            loading={isFirstImage ? "eager" : "lazy"}
                            fetchPriority={isFirstImage ? "high" : "auto"}
                            decoding="async"
                            className="w-full cursor-pointer hover:opacity-90 transition-opacity"
                            onClick={() => {
                              // Find the index in images array
                              const imageIndex = project.contentBlocks!
                                .slice(0, index + 1)
                                .filter(b => b.type === 'image' && !b.content.endsWith('.mp4') && !b.content.endsWith('.webm'))
                                .length - 1;
                              setLightboxIndex(imageIndex);
                              setLightboxOpen(true);
                            }}
                          />
                        )}
                        {(block.caption || block.captionHr) && (
                          <p className="text-xs text-gray-500 text-center mt-2 italic">
                            {language === "hr" ? (block.captionHr || block.caption) : block.caption}
                          </p>
                        )}
                        {/* Show project info below first image */}
                        {isFirstImage && (
                          <div className="flex flex-wrap gap-2 md:gap-4 text-xs text-gray-500 justify-center mt-4 md:mt-6">
                            {project.year && <span>{project.year}</span>}
                            {project.client && <span>{language === "hr" ? (project.clientHr || project.client) : project.client}</span>}
                            {project.category && <span>{project.category}</span>}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="max-w-2xl mx-auto">
                        <div
                          className="text-sm leading-relaxed text-gray-700 prose prose-sm"
                          dangerouslySetInnerHTML={{
                            __html: language === "hr" ? (block.contentHr || block.content) : block.content
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              // Fallback to old format (media array)
              mediaArray.length > 0 ? (
                <>
                  {project.description && (
                    <div className="max-w-2xl mx-auto mb-12">
                      <div
                        className="text-sm text-gray-600 prose prose-sm mx-auto project-description"
                        dangerouslySetInnerHTML={{
                          __html: language === "hr" ? (project.descriptionHr || project.description) : project.description
                        }}
                      />
                    </div>
                  )}
                  {mediaArray.map((mediaUrl, index) => (
                    <div key={index}>
                      {mediaUrl.endsWith(".mp4") || mediaUrl.endsWith(".webm") ? (
                        <video
                          src={getImageUrl(mediaUrl)}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full"
                        />
                      ) : (
                        <img
                          src={getImageUrl(mediaUrl)}
                          alt={`${language === "hr" ? (project.titleHr || project.title) : project.title} - ${index + 1}`}
                          width={1920}
                          height={1080}
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          decoding="async"
                          className="w-full cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() => handleImageClick(index)}
                        />
                      )}
                    </div>
                  ))}
                </>
              ) : (
                <img
                  src={getImageUrl(project.coverImage)}
                  alt={language === "hr" ? (project.titleHr || project.title) : project.title}
                  width={1920}
                  height={1080}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => {
                    setLightboxIndex(0);
                    setLightboxOpen(true);
                  }}
                />
              )
            )}
          </div>

          {/* Lightbox */}
          <Lightbox
            open={lightboxOpen}
            close={() => setLightboxOpen(false)}
            slides={imageSlides.length > 0 ? imageSlides : [{ src: getImageUrl(project.coverImage) }]}
            index={lightboxIndex}
          />

          <div className="flex justify-between items-center gap-4 mt-12 md:mt-20 pt-6 md:pt-8 border-t border-gray-200">
            <div className="flex-1 min-w-0">
              {prevProject && (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="text-xs md:text-sm hover:opacity-50 transition-opacity block truncate"
                >
                  ← {language === "hr" ? (prevProject.titleHr || prevProject.title) : prevProject.title}
                </Link>
              )}
            </div>
            <div className="flex-1 min-w-0 text-right">
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="text-xs md:text-sm hover:opacity-50 transition-opacity block truncate"
                >
                  {language === "hr" ? (nextProject.titleHr || nextProject.title) : nextProject.title} →
                </Link>
              )}
            </div>
          </div>

          {/* You may also like */}
          {relatedProjects.length > 0 && (
            <div className="mt-12 pt-12 md:mt-20 md:pt-20 border-t border-gray-200">
              <h2 className="text-lg md:text-xl font-normal mb-6 md:mb-8">
                {language === "hr" ? "Također bi vas moglo zanimati" : "You may also like"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((relatedProject) => (
                  <Link
                    key={relatedProject.slug}
                    href={`/projects/${relatedProject.slug}`}
                    className="group block"
                  >
                    <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden mb-3">
                      <img
                        src={getImageUrl(relatedProject.coverImage)}
                        alt={language === "hr" ? (relatedProject.titleHr || relatedProject.title) : relatedProject.title}
                        width={400}
                        height={300}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="text-sm font-normal group-hover:opacity-50 transition-opacity">
                      {language === "hr" ? (relatedProject.titleHr || relatedProject.title) : relatedProject.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
