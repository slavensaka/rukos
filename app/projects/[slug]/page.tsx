"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import projects from "@/data/projects.json";
import { notFound } from "next/navigation";
import { use } from "react";

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const { language } = useLanguage();

  const projectIndex = projects.findIndex((p) => p.slug === resolvedParams.slug);
  if (projectIndex === -1) notFound();

  const project = projects[projectIndex];
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16">
            <h1 className="text-2xl font-normal mb-4">
              {language === "hr" ? project.title_hr : project.title_en}
            </h1>
            <p className="text-sm text-gray-600 mb-2">
              {language === "hr" ? project.description_hr : project.description_en}
            </p>
            <p className="text-xs text-gray-500">
              {project.year}
            </p>
          </div>

          <div className="space-y-12">
            {project.media.map((mediaUrl, index) => (
              <div key={index}>
                {mediaUrl.endsWith(".mp4") || mediaUrl.endsWith(".webm") ? (
                  <video
                    src={mediaUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full"
                  />
                ) : (
                  <img
                    src={mediaUrl}
                    alt={`${language === "hr" ? project.title_hr : project.title_en} - ${index + 1}`}
                    className="w-full"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-20 pt-8 border-t border-gray-200">
            <div>
              {prevProject && (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="text-sm hover:opacity-50 transition-opacity"
                >
                  ← {language === "hr" ? prevProject.title_hr : prevProject.title_en}
                </Link>
              )}
            </div>
            <div>
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="text-sm hover:opacity-50 transition-opacity"
                >
                  {language === "hr" ? nextProject.title_hr : nextProject.title_en} →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
