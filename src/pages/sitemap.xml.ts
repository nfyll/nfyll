import type { APIRoute } from 'astro';

// The site's list of public pages for search engines, by the addresses the menu uses
// (no `.html`; the home page is `/`). Read from the page files themselves, so a new page
// appears here by itself. The "Page not found" page is left out.
const pageFiles = Object.keys(import.meta.glob('./*.astro'));

export const GET: APIRoute = ({ site }) => {
  const paths = pageFiles
    .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, ''))
    .filter((name) => name !== '404')
    .map((name) => (name === 'index' ? '/' : `/${name}`))
    .sort();
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
