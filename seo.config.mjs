// Portão de indexação (zero fabricação).
// Páginas novas nascem com `false`: ficam noindex e fora do sitemap.
// Depois que a Galfort revisar o texto, troque para `true` e faça o deploy.
// Home, galeria e contato refletem conteúdo já publicado em galfort.com.br e nascem indexáveis.
export const REVIEWED = {
  '/': true,
  '/galeria/': true,
  '/contato/': true,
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
