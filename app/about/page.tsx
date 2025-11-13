"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { language } = useLanguage();

  const content = {
    hr: {
      title: "Studio",
      paragraphs: [
        "Studio Rukovanjski je nezavisni grafički dizajn studio sa sjedištem u Hrvatskoj.",
        "Specijalizirani smo za vizualne identitete, dizajn ambalaže i editorial dizajn.",
        "Naš pristup temelji se na minimalizmu, funkcionalnosti i pažnji prema detaljima.",
        "Surađujemo s klijentima širom regije na projekcima različitih razmjera i potreba."
      ]
    },
    en: {
      title: "Studio",
      paragraphs: [
        "Studio Rukovanjski is an independent graphic design studio based in Croatia.",
        "We specialize in visual identities, packaging design, and editorial design.",
        "Our approach is rooted in minimalism, functionality, and attention to detail.",
        "We collaborate with clients across the region on projects of various scales and needs."
      ]
    }
  };

  const current = content[language];

  return (
    <main className="min-h-screen pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-normal mb-12 text-center">
            {current.title}
          </h1>
          <div className="space-y-4 text-sm leading-relaxed text-center">
            {current.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
