import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/login/', '/supreme/'],
      },
    ],
    sitemap: 'https://rukos.vercel.app/sitemap.xml',
  };
}
