import type { APIRoute } from 'astro';
import { LABORE_COMPANY, SITE_ORIGIN } from '../config/site.config';
import { absUrl } from '../lib/schema';
import { blogSlug, getPublishedBlogPosts } from '../lib/blog';

export const prerender = true;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const GET: APIRoute = async () => {
  const posts = await getPublishedBlogPosts();
  const items = posts
    .map((post) => {
      const url = absUrl(`/blog/${blogSlug(post)}`);
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
      <description>${escapeXml(post.data.description)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(`${LABORE_COMPANY.name} — novidades`)}</title>
    <link>${SITE_ORIGIN}/blog</link>
    <description>${escapeXml(`Artigos da Labore sobre recrutamento, carreira e segurança do trabalho em ${LABORE_COMPANY.city}.`)}</description>
    <language>pt-BR</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
