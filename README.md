# Galfort – site em Astro

Recriação de galfort.com.br em Astro (estático), com SEO técnico corrigido e estrutura para crescimento orgânico.

## Começar

```bash
npm install
npm run images:download   # baixa fotos, logo e logos de clientes do site atual para src/assets/
npm run dev               # http://localhost:4321
npm run build             # gera dist/
```

Deploy: Vercel (importar o repositório; `vercel.json` já define trailing slash, cache e headers).

Variáveis opcionais (`.env.example`):
- `PUBLIC_GTM_ID`: Google Tag Manager (`GTM-PNWD6W5P`). Sem ele, nenhum script do Google carrega. O GA4 é configurado dentro do GTM. O GTM só carrega após o aceite no banner de cookies (Consent Mode v2, defaults negados).
- `PUBLIC_GA_ID`: obsoleto. O site não lê mais esta variável; o GA4 agora é configurado dentro do GTM.
- Formulário de contato: envia por `fetch` para o Google Apps Script. Troque `APPS_SCRIPT_URL` em `src/components/ContactForm.astro`.

## Estrutura

| Rota | Arquivo | Indexa hoje? |
|---|---|---|
| `/` | `src/pages/index.astro` | Sim |
| `/galeria/` | `src/pages/galeria.astro` | Sim |
| `/contato/` | `src/pages/contato.astro` | Sim |
| `/estrutura-metalica-pre-fabricada/` | guia pilar | Sim (desde 2026-11-27) |
| `/estruturas-metalicas/` e `/<slug>/` (7 aplicações) | `src/pages/estruturas-metalicas/` | Sim (desde 2026-11-27) |
| `/privacidade/` | `src/pages/privacidade.astro` | Sim |

Conteúdo editável em `src/data/` (`site.ts`, `applications.ts`, `gallery.ts`, `clients.ts`).

## Portão de indexação (importante)

Páginas novas nascem com `noindex` e fora do sitemap. O controle fica em `seo.config.mjs`.
Depois que a Galfort revisar o texto de uma página, troque `false` por `true` e faça o deploy.
Isso aplica `index,follow` e inclui a URL no `sitemap-index.xml`.

## O que mudou em relação ao site antigo

- Title e description únicos por página. `meta keywords` e `revisit-after` removidos (o Google ignora).
- Páginas próprias para cada aplicação, no lugar de âncoras (`#sobre-nos` etc.).
- JSON-LD em `@graph`: Organization+LocalBusiness, WebSite, página, BreadcrumbList, Service e FAQPage.
- Canonical, Open Graph e Twitter Card por página. Sitemap e robots.txt.
- Imagens via `astro:assets`: WebP responsivo com `srcset`, `width`/`height` (sem CLS), lazy-load e LCP com `fetchpriority="high"`.
- Vídeo do YouTube em *facade* (iframe só carrega no clique). Mapa com iframe lazy.
- Ícones em SVG inline (sem requisições extras). Lightbox em `<dialog>` nativo.
- Telefone único: (11) 94071-9907. "mais de 40 anos" em todo o site.
- Formulário funcional e cliques de WhatsApp enviados à dataLayer (evento `generate_lead`), para o GTM disparar.
- Rodapé sem crédito de desenvolvedor e sem links `#` de redes sociais.

## Pendências

Indexação liberada em 2026-11-27 para as 12 rotas originais (13 com `/privacidade/`).

1. **Revisar** os textos de `applications.ts` e do guia pilar com a Galfort. Acrescentar dados reais: obras, vãos, áreas, cidades.
2. Não citar nome de norma. O texto aprovado é: executadas dentro das normas técnicas aplicáveis a cada etapa da obra.
3. **Redes sociais**: informar os links reais e reativar no rodapé.
4. Configurar `PUBLIC_GTM_ID` (na Vercel) e a URL do Google Apps Script em `ContactForm.astro`. `PUBLIC_GA_ID` está obsoleto.
5. Cadastrar o domínio no Search Console e enviar `sitemap-index.xml`.
6. Alinhar o Perfil da Empresa no Google (nome, endereço, telefone) ao rodapé do site.
7. Configurar redirecionamento do domínio antigo e `www` → apex no painel do domínio (Vercel).
8. Conferir PageSpeed/Core Web Vitals com as imagens reais.

## Próximos passos de crescimento orgânico

- Cases com dados reais (tipo de obra, vão, área, cidade) em páginas próprias.
- Blog informativo e transacional: custo, prazo e comparação com outros sistemas construtivos. Sem número sem fonte.
- Avaliações reais no Google e links de entidades do setor.
