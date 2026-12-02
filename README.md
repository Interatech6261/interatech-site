# INTERATECH

Site institucional da INTERATECH Formação Profissional, com informações sobre cursos de informática, tecnologia e desenvolvimento profissional em Volta Redonda - RJ. O site é gerado estaticamente com Astro.

## Tecnologias

- Astro 7
- TypeScript e CSS
- `@astrojs/sitemap`
- Otimização de imagens com Sharp

## Desenvolvimento

Requisitos: Node.js e npm.

```sh
npm ci
npm run dev
```

Para validar a versão de produção:

```sh
npm run build
npm run preview
```

O build estático é gerado em `dist/`. O conteúdo das categorias e cursos fica em `src/data/courses.json`; informações públicas, contato e domínio ficam em `src/config/site.ts`.

## SEO e publicação

- Títulos, descrições, canonical e metadados Open Graph/Twitter são definidos por página no layout base.
- O layout publica dados estruturados JSON-LD para a organização educacional e o site. Páginas internas também podem incluir breadcrumbs e dados específicos.
- O sitemap é gerado durante o build. `public/robots.txt` informa sua localização.
- Imagens locais são otimizadas pelo Astro; imagens de conteúdo incluem texto alternativo.
- `public/_headers` define cache curto para páginas e cache imutável para arquivos versionados em `/_astro/`.
- O domínio canônico está definido em `astro.config.mjs` e `src/config/site.ts`.

Antes de publicar alterações de domínio, atualize os dois arquivos de configuração e o endereço do sitemap em `public/robots.txt`.

## Pendências antes da publicação definitiva

A política em `src/pages/politica-de-privacidade.astro` contém campos de exemplo para dados societários, responsável por privacidade, contato e retenção. A página está marcada como `noindex` até que esses dados sejam substituídos por informações oficiais. Não preencher esses campos por suposição.

Confirme também no ambiente de hospedagem:

- HTTPS, domínio canônico e redirecionamentos;
- disponibilidade do sitemap e do `robots.txt`;
- regras de cache configuradas em `public/_headers`;
- propriedade do domínio e sitemap no Google Search Console.

O build local verifica a geração do site, mas não confirma indexação em buscadores nem a configuração do domínio em produção.
