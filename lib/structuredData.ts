export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://rukos.vercel.app/#organization",
  "name": "Studio Rukovanjski",
  "alternateName": "Rukovanjski Design Studio",
  "url": "https://rukos.vercel.app",
  "logo": {
    "@type": "ImageObject",
    "url": "https://rukos.vercel.app/logo.png",
    "width": 600,
    "height": 600
  },
  "description": "Independent graphic design studio specializing in visual identities, packaging design, and editorial design.",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "HR",
    "addressLocality": "Croatia"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "email": "info@studiorukovanjski.com",
    "availableLanguage": ["en", "hr"]
  },
  "sameAs": [
    "https://www.linkedin.com/company/studiorukovanjski",
    "https://www.facebook.com/studiorukovanjski",
    "https://www.instagram.com/studiorukovanjski"
  ]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://rukos.vercel.app/#website",
  "url": "https://rukos.vercel.app",
  "name": "Studio Rukovanjski",
  "description": "Graphic design portfolio and studio website",
  "publisher": {
    "@id": "https://rukos.vercel.app/#organization"
  },
  "inLanguage": ["en", "hr"],
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://rukos.vercel.app/projects?search={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const creativeWorkSchema = (project: {
  title: string;
  titleHr?: string | null;
  description?: string | null;
  descriptionHr?: string | null;
  slug: string;
  coverImage: string;
  year?: string | null;
  category?: string | null;
  client?: string | null;
  clientHr?: string | null;
}) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": `https://rukos.vercel.app/projects/${project.slug}#creativework`,
  "name": project.title,
  "alternateName": project.titleHr || project.title,
  "description": project.description || `Design project by Studio Rukovanjski`,
  "image": project.coverImage.startsWith('http') ? project.coverImage : `https://rukos.vercel.app${project.coverImage}`,
  "url": `https://rukos.vercel.app/projects/${project.slug}`,
  "creator": {
    "@id": "https://rukos.vercel.app/#organization"
  },
  "datePublished": project.year ? `${project.year}-01-01` : undefined,
  "inLanguage": ["en", "hr"],
  "genre": project.category || "Design",
  "sponsor": project.client ? {
    "@type": "Organization",
    "name": project.client
  } : undefined
});

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://rukos.vercel.app/#localbusiness",
  "name": "Studio Rukovanjski",
  "image": "https://rukos.vercel.app/logo.png",
  "url": "https://rukos.vercel.app",
  "email": "info@studiorukovanjski.com",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "HR",
    "addressLocality": "Croatia"
  },
  "priceRange": "$$",
  "sameAs": [
    "https://www.linkedin.com/company/studiorukovanjski",
    "https://www.facebook.com/studiorukovanjski",
    "https://www.instagram.com/studiorukovanjski"
  ]
};
