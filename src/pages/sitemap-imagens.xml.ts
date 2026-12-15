// Sitemap de imagens gerado no build a partir dos assets reais (URLs com hash do Astro).
// Referenciado no robots.txt; o sitemap principal continua sendo o sitemap-index.xml.
import { getImage } from 'astro:assets';
import { asset } from '../lib/images';
import { GALLERY } from '../data/gallery';
import { APPLICATIONS } from '../data/applications';
import { SITE } from '../data/site';

export const prerender = true;

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function imageUrl(path: string): Promise<string | undefined> {
  const img = asset(path);
  if (!img) return undefined;
  const out = await getImage({ src: img, width: 1600, format: 'webp', quality: 80 });
  return new URL(out.src, SITE.url).href;
}

export async function GET() {
  const entries: { page: string; images: { loc: string; caption: string }[] }[] = [];

  const galleryImages = (
    await Promise.all(
      GALLERY.map(async (g) => {
        const loc = await imageUrl(`trabalhos/${g.n}.webp`);
        return loc ? { loc, caption: g.alt } : undefined;
      })
    )
  ).filter((x): x is { loc: string; caption: string } => Boolean(x));
  entries.push({ page: `${SITE.url}/galeria/`, images: galleryImages });

  for (const app of APPLICATIONS) {
    const loc = await imageUrl(app.ogImage);
    if (loc) {
      entries.push({
        page: `${SITE.url}/estruturas-metalicas/${app.slug}/`,
        images: [{ loc, caption: app.ogAlt }],
      });
    }
  }

  const guide = await imageUrl('images/estrutura_metalica.webp');
  if (guide) {
    entries.push({
      page: `${SITE.url}/estrutura-metalica-pre-fabricada/`,
      images: [{ loc: guide, caption: 'Estrutura metálica de aço contra o céu azul' }],
    });
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries.map(
      (e) =>
        `  <url>\n    <loc>${esc(e.page)}</loc>\n${e.images
          .map(
            (i) =>
              `    <image:image>\n      <image:loc>${esc(i.loc)}</image:loc>\n      <image:caption>${esc(i.caption)}</image:caption>\n    </image:image>`
          )
          .join('\n')}\n  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
