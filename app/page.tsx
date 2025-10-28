"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import projects from "@/data/projects.json";

export default function Home() {
  const { language } = useLanguage();

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {projects.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="group block relative">
              <div className="overflow-hidden relative">
                {project.cover && (
                  <>
                    <img
                      src={project.cover}
                      alt={language === "hr" ? project.title_hr : project.title_en}
                      className="w-full h-auto transition-all duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <h2 className="text-white text-xl md:text-2xl font-normal text-center px-6">
                        {language === "hr" ? project.title_hr : project.title_en}
                      </h2>
                    </div>
                  </>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
