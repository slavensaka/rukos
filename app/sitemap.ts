import { MetadataRoute } from 'next';

async function getProjects() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://rukos.vercel.app';
    const response = await fetch(`${baseUrl}/api/projects`, {
      next: { revalidate: 3600 }
    });

    if (!response.ok) return [];
    return response.json();
  } catch (error) {
    console.error('Error fetching projects for sitemap:', error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();

  const projectUrls = projects.map((project: any) => ({
    url: `https://rukos.vercel.app/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    alternates: {
      languages: {
        en: `https://rukos.vercel.app/projects/${project.slug}`,
        hr: `https://rukos.vercel.app/projects/${project.slug}?lang=hr`,
      },
    },
  }));

  return [
    {
      url: 'https://rukos.vercel.app',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: 'https://rukos.vercel.app',
          hr: 'https://rukos.vercel.app?lang=hr',
        },
      },
    },
    {
      url: 'https://rukos.vercel.app/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          en: 'https://rukos.vercel.app/about',
          hr: 'https://rukos.vercel.app/about?lang=hr',
        },
      },
    },
    {
      url: 'https://rukos.vercel.app/contact',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: {
        languages: {
          en: 'https://rukos.vercel.app/contact',
          hr: 'https://rukos.vercel.app/contact?lang=hr',
        },
      },
    },
    ...projectUrls,
  ];
}
