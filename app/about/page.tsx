"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { language } = useLanguage();

  const content = {
    hr: {
      title: "O studiju",
      paragraphs: [
        "Studio Rukovanjski je nezavisni grafički dizajn studio sa sjedištem u Hrvatskoj, osnovan s vizijom stvaranja iznimnih vizualnih rješenja.",
        "Specijalizirani smo za vizualne identitete, dizajn ambalaže i editorial dizajn. Svaki projekt pristupamo s pažnjom prema funkcionalnosti, estetici i pričama naših klijenata.",
        "Naš pristup temelji se na minimalizmu, funkcionalnosti i pažnji prema detaljima. Vjerujemo da dobar dizajn komunicira jasno, izaziva reakcije i ostavlja trajan dojam.",
        "Surađujemo s klijentima širom regije na projekcima različitih razmjera — od startup brendova do etabliranih kompanija koje traže osvježenje identiteta."
      ]
    },
    en: {
      title: "About the Studio",
      paragraphs: [
        "Studio Rukovanjski is an independent graphic design studio based in Croatia, founded with a vision to create exceptional visual solutions.",
        "We specialize in visual identities, packaging design, and editorial design. Each project is approached with attention to functionality, aesthetics, and our clients' stories.",
        "Our approach is rooted in minimalism, functionality, and attention to detail. We believe good design communicates clearly, evokes responses, and leaves a lasting impression.",
        "We collaborate with clients across the region on projects of various scales — from startup brands to established companies seeking brand refreshes."
      ]
    }
  };

  const current = content[language];

  return (
    <main id="main-content" className="min-h-screen pb-20">
      <div className="container mx-auto px-6 lg:px-12">
        <article className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-normal mb-12 text-center">
            {current.title}
          </h1>
          <div className="space-y-6 text-sm leading-relaxed">
            {current.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-gray-700">{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
