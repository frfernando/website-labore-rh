import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_ORIGIN } from '../config/site.config';
import { blogSlug } from '../lib/blog';

export const prerender = true;

const STATIC_PATHS = [
  '/',
  '/vagas',
  '/cadastrar-curriculo',
  '/contato',
  '/blog',
  '/servicos',
  '/a-empresa',
  '/duvidas',
  '/privacy',
  '/terms',
  '/accessibility',
];

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const services = await getCollection('services');

  const entries: { loc: string; lastmod: string }[] = [
    ...STATIC_PATHS.map((path) => ({
      loc: `${SITE_ORIGIN}${path === '/' ? '/' : path}`,
      lastmod: today,
    })),
    ...posts.map((post) => ({
      loc: `${SITE_ORIGIN}/blog/${blogSlug(post)}`,
      lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10),
    })),
    ...services.map((service) => ({
      loc: `${SITE_ORIGIN}/servicos/${service.id}`,
      lastmod: today,
    })),
  ];

  const urls = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
