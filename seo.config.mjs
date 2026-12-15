// Portão de indexação (zero fabricação).
// Páginas novas nascem com `false`: ficam noindex e fora do sitemap.
// Depois que a Galfort revisar o texto, troque para `true` e faça o deploy.
// As 12 rotas originais foram liberadas para indexação em 2026-11-27;
// /privacidade/ entra indexável neste PR (13 URLs no sitemap).
export const REVIEWED = {
  '/': true,
  '/galeria/': true,
  '/contato/': true,
  '/privacidade/': true,
  '/estrutura-metalica-pre-fabricada/': true,
  '/estruturas-metalicas/': true,
  '/estruturas-metalicas/galpoes/': true,
  '/estruturas-metalicas/mezaninos/': true,
  '/estruturas-metalicas/ginasios/': true,
  '/estruturas-metalicas/edificios/': true,
  '/estruturas-metalicas/industrial/': true,
  '/estruturas-metalicas/logistica/': true,
  '/estruturas-metalicas/comercial/': true,
};

export const SITE_URL = 'https://galfort.com.br';

export function isIndexable(path) {
  return REVIEWED[path] === true;
}
