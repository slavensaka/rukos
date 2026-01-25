"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";
import { Project } from "@/lib/supabase";
import { getImageUrl } from "@/lib/images";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface ProjectClientContentProps {
  project: Project;
  prevProject: Project | null;
  nextProject: Project | null;
  relatedProjects: Project[];
}

export default function ProjectClientContent({
  project,
  prevProject,
  nextProject,
  relatedProjects,
}: ProjectClientContentProps) {
  const { language } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const mediaArray = Array.isArray(project.media) ? project.media : [];

  const imageSlides = project.contentBlocks && project.contentBlocks.length > 0
    ? project.contentBlocks
        .filter((block) => block.type === 'image' && !block.content.endsWith(".mp4") && !block.content.endsWith(".webm"))
        .map((block) => ({ src: getImageUrl(block.content) }))
    : mediaArray
        .filter((url) => !url.endsWith(".mp4") && !url.endsWith(".webm"))
        .map((src) => ({ src: getImageUrl(src) }));

  return (
    <>
      <div className="space-y-6">
        {project.contentBlocks && project.contentBlocks.length > 0 ? (
          project.contentBlocks.map((block, index) => {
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
                      <div className="relative w-full aspect-[16/9]">
                        <Image
                          src={getImageUrl(block.content)}
                          alt={`${language === "hr" ? (project.titleHr || project.title) : project.title} — Image ${index + 1}`}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                          className="object-contain cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() => {
                            const imageIndex = project.contentBlocks!
                              .slice(0, index + 1)
                              .filter(b => b.type === 'image' && !b.content.endsWith('.mp4') && !b.content.endsWith('.webm'))
                              .length - 1;
                            setLightboxIndex(imageIndex);
                            setLightboxOpen(true);
                          }}
                          quality={85}
                        />
                      </div>
                    )}
                    {(block.caption || block.captionHr) && (
                      <p className="text-xs text-gray-500 text-center mt-2 italic">
                        {language === "hr" ? (block.captionHr || block.caption) : block.caption}
                      </p>
                    )}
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
          mediaArray.length > 0 && (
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
                    <div className="relative w-full aspect-[16/9]">
                      <Image
                        src={getImageUrl(mediaUrl)}
                        alt={`${language === "hr" ? (project.titleHr || project.title) : project.title} — Image ${index + 1}`}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                        className="object-contain cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() => {
                          const imageIndex = mediaArray
                            .slice(0, index + 1)
                            .filter((url) => !url.endsWith(".mp4") && !url.endsWith(".webm"))
                            .length - 1;
                          setLightboxIndex(imageIndex);
                          setLightboxOpen(true);
                        }}
                        quality={85}
                      />
                    </div>
                  )}
                </div>
              ))}
            </>
          )
        )}
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={imageSlides.length > 0 ? imageSlides : [{ src: getImageUrl(project.coverImage) }]}
        index={lightboxIndex}
      />

      <nav className="flex justify-between items-center gap-4 mt-12 md:mt-20 pt-6 md:pt-8 border-t border-gray-200" aria-label="Project navigation">
        <div className="flex-1 min-w-0">
          {prevProject && (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="text-xs md:text-sm hover:opacity-50 transition-opacity block truncate"
              aria-label={`Previous project: ${prevProject.title}`}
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
              aria-label={`Next project: ${nextProject.title}`}
            >
              {language === "hr" ? (nextProject.titleHr || nextProject.title) : nextProject.title} →
            </Link>
          )}
        </div>
      </nav>

      {relatedProjects.length > 0 && (
        <section className="mt-12 pt-12 md:mt-20 md:pt-20 border-t border-gray-200">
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
                <article className="aspect-[4/3] bg-gray-100 relative overflow-hidden mb-3">
                  <Image
                    src={getImageUrl(relatedProject.coverImage)}
                    alt={`${language === "hr" ? (relatedProject.titleHr || relatedProject.title) : relatedProject.title} — Related project`}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    className="object-cover transition-all duration-300 group-hover:scale-105"
                    quality={75}
                  />
                </article>
                <h3 className="text-sm font-normal group-hover:opacity-50 transition-opacity">
                  {language === "hr" ? (relatedProject.titleHr || relatedProject.title) : relatedProject.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
