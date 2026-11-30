# RECUPERATECH

Site institucional da RECUPERATECH, assistência técnica de computadores e notebooks em Volta Redonda - RJ. O projeto é um site estático feito com Astro.

## Tecnologias

- Astro 7
- TypeScript
- CSS
- `@astrojs/sitemap`
- Otimização de imagens pelo serviço Sharp do Astro

## Desenvolvimento

Instale as dependências e inicie o servidor local:

```sh
npm ci
npm run dev
```

Gere e visualize a versão de produção:

```sh
npm run build
npm run preview
```

O build estático é gerado em `dist/`. A configuração de site e sitemap fica em `astro.config.mjs`; informações públicas da empresa e os endereços de contato ficam em `src/config/site.ts`.

## SEO já implementado

- Título, descrição, canonical, Open Graph e Twitter Card por página, compartilhados pelo layout base.
- HTML em português do Brasil (`pt-BR`).
- Sitemap gerado no build; a página 404 é excluída.
- `robots.txt` permite rastreamento e informa o endereço do sitemap.
- Dados estruturados JSON-LD para a empresa, breadcrumbs, catálogo de serviços e FAQ.
- Imagens com texto alternativo e formatos WebP.
- Cache Netlify: páginas com validade curta e assets versionados do Astro com cache imutável.

## Pendências de SEO e conteúdo

### Alta prioridade — completar a política de privacidade

A página `src/pages/politica-de-privacidade.astro` ainda contém um aviso editorial e campos de exemplo. Antes da publicação definitiva, substituir pelos dados oficiais:

- Razão social completa e CNPJ.
- Nome do controlador e/ou encarregado de dados (DPO).
- E-mail para assuntos de privacidade.
- Prazos de retenção de dados.

Não preencher esses campos por suposição. Se a política ainda não estiver pronta para publicação, avaliar temporariamente impedir sua indexação.

### Melhorias recomendadas

- **SEO local:** o título da página de serviços não menciona a cidade. Avaliar `Serviços de Informática em Volta Redonda | RECUPERATECH` em `src/pages/servicos.astro`.
- **Compartilhamento social:** atualmente as páginas usam a mesma imagem da Home. Criar uma imagem social dedicada, preferencialmente em proporção 1200 × 630, e definir imagens adequadas para as páginas principais.
- **Dados locais estruturados:** adicionar coordenadas, horários de atendimento e outros dados locais somente após confirmação pela empresa. A estrutura atual está em `src/layouts/BaseLayout.astro`.
- **Search Console:** verificar a propriedade do domínio, enviar o sitemap e acompanhar indexação, consultas e Core Web Vitals.
- **Hospedagem:** confirmar em produção o HTTPS, redirecionamentos para o domínio canônico sem `www`, disponibilidade do `robots.txt` e sitemap e aplicação das regras de cache do Netlify.

## Resultado da revisão técnica

Na versão gerada localmente, as páginas principais têm títulos e descrições distintos, cada página tem um único `H1`, as imagens possuem texto alternativo e não foram encontrados links internos quebrados. Os JSON-LD gerados são JSON válido.

A revisão não confirmou a indexação no Google nem o comportamento do domínio publicado. Esses pontos precisam ser verificados no Search Console e na hospedagem em produção.
