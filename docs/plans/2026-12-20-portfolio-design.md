# Design Spec: Portfólio Pessoal — Guilherme Altmann

- **Autor**: Agente de IA / Guilherme Altmann
- **Data**: 2026-12-20
- **Status**: Aprovado

## 1. Contexto e Motivação

Criar o novo portfólio pessoal de **Guilherme Altmann** (Engenheiro de Software Sênior na Qive e Especialista em Arquitetura de Soluções, com +12 anos projetando sistemas críticos em produção), evoluindo a identidade editorial do site anterior (`guilherme-altmann.sureknack4.chatgpt.site`) com:

- Agregação automática dos **dois perfis do Medium** (`@altmannguilherme` e `@guilherme.altmann`) via feeds RSS públicos com revalidação incremental (ISR) e fallback estático resiliente;
- Destaque da mentoria presencial realizada no **TDC X Porto Alegre 2026** (*"O Código é a Parte Fácil: Desenvolvendo Soft Skills para Escalar sua Carreira"*, Participação Especial Qive);
- Foto de perfil e ativos hospedados localmente, sem dependência do domínio anterior;
- Estrutura pronta para deploy gratuito na **Vercel** (Next.js App Router + TypeScript).

## 2. Requisitos de Negócio e Sucesso

1. **Identidade visual fiel e evoluída**: manter o tema editorial claro com papel creme (`#f7f5ef`), tinta (`#1a1921`), secundário (`#58535f`), divisórias sutis (`#d6d0da`), índigo (`#4e35b3`), roxo profundo (`#282054`) e lavanda (`#ded6fb`), com tipografia web consistente (`Inter` + `JetBrains Mono`) e layout responsivo desktop/mobile.
2. **Seção de Artigos (Medium) unificada e resiliente**:
   - Ler `https://medium.com/feed/@altmannguilherme` e `https://medium.com/feed/@guilherme.altmann` em paralelo no servidor;
   - Deduplicar, sanitizar HTML/CDATA, formatar datas em `pt-BR`, ordenar por data decrescente e rotular a origem (*Medium pessoal* vs *Engenharia Qive*);
   - Garantir fallback estático com os 3 artigos verificados caso qualquer feed falhe ou ultrapasse o timeout;
   - Exibir links diretos para ambos os perfis no Medium.
3. **Cobertura completa de conteúdo**:
   - **Hero**: cargo atual na Qive, +12 anos em produção, arquitetura de soluções e IA aplicada, CTAs e foto local `guilherme.jpg` com legenda `Porto Alegre, RS · Brasil`.
   - **Sobre mim**: atuação técnica e áreas de foco em badges.
   - **Artigos**: feed unificado dos dois perfis no Medium.
   - **Projetos**: `Agente de refinamento` e `my-skills-ia` + link para GitHub (`@GuilhermeAltmann`).
   - **Palestras**: `Design for Failure` (TDC Florianópolis 2026) e `Meu chatbot está vazando dados?` (TDC no Rec’n’Play 2026).
   - **Mentoria**: destaque da mentoria presencial no **TDC X Porto Alegre 2026** + convite de mentoria de carreira em tecnologia com CTA para LinkedIn.
   - **Contato & Footer**: bloco roxo profundo de alto contraste com links para LinkedIn, ambos os perfis do Medium e GitHub.
4. **Qualidade técnica, acessibilidade e SEO**: HTML semântico, skip-link, `focus-visible`, prioridade de carregamento na imagem LCP do hero, testes unitários do agregador RSS, lint e build limpos.

## 3. Abordagem Proposta e Arquitetura

- **Stack**: Next.js (App Router, React Server Components, TypeScript) pronto para deploy na Vercel com ISR (`revalidate = 3600`).
- **Separação de responsabilidades**:
  - `src/services/medium-rss.ts`: integração HTTP/XML isolada (fetch paralelo com `Promise.allSettled`, `AbortSignal.timeout`, parsing de RSS 2.0/CDATA, deduplicação por `guid`/URL normalizada, merge com fallback estático).
  - `src/data/`: dados estáticos tipados (`portfolio.ts` e `articles-fallback.ts`).
  - `src/components/`: componentes visuais puros (*presentational/dumb*), majoritariamente Server Components, minimizando JavaScript enviado ao navegador.
  - `src/app/globals.css`: tokens CSS editoriais, tipografia fluida (`clamp`), responsividade e micro-interações CSS puras (respeitando `prefers-reduced-motion`).

```text
[Medium RSS @altmannguilherme] ──┐
                                 ├─▶ Promise.allSettled (timeout 4s)
[Medium RSS @guilherme.altmann] ─┘          │
                                            ▼
                              [Parse XML + Sanitize + Dedupe]
                                            │
                       (fallback se feed falhar ou vier vazio)
                                            ▼
                           [Merge + Sort by publishedAt DESC]
                                            │
                                            ▼
                         [RSC page.tsx (ISR revalidate = 3600s)]
```

## 4. Estrutura de Arquivos e Novos Componentes

- `public/images/guilherme.jpg` — foto local de perfil.
- `src/app/layout.tsx` — fontes (`Inter`, `JetBrains Mono`), `lang="pt-BR"`, metadata SEO e Open Graph.
- `src/app/globals.css` — tokens editoriais, estilos de layout, acessibilidade e responsividade.
- `src/app/page.tsx` — Server Component principal com ISR (`revalidate = 3600`).
- `src/app/robots.ts` e `src/app/sitemap.ts` — SEO técnico.
- `src/data/portfolio.ts` — dados tipados (perfil, navegação, sobre, projetos, palestras, mentoria, contato).
- `src/data/articles-fallback.ts` — lista curada de fallback dos 3 artigos verificados.
- `src/services/medium-rss.ts` — agregador e parser de RSS do Medium.
- `src/services/medium-rss.test.ts` — testes unitários (parsing, CDATA, deduplicação, ordenação e fallback).
- `src/components/Header.tsx` — navegação responsiva com skip-link e menu mobile acessível.
- `src/components/Hero.tsx` — seção principal com retrato LCP prioritário.
- `src/components/AboutSection.tsx` — bio e áreas de foco.
- `src/components/ArticlesSection.tsx` — listagem editorial de artigos do Medium + links para os 2 perfis.
- `src/components/EntriesSection.tsx` — componente reutilizável de linhas editoriais (`Projetos` e `Palestras`).
- `src/components/MentorshipSection.tsx` — mentoria realizada no TDC X POA 2026 + mentoria de carreira.
- `src/components/ContactSection.tsx` — faixa roxa de contato com LinkedIn, Medium e GitHub.
- `src/components/Footer.tsx` — rodapé editorial.

## 5. Contratos e Modelo de Dados

```ts
export interface MediumArticle {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  publishedAt: string; // ISO-8601
  sourceHandle: '@altmannguilherme' | '@guilherme.altmann';
  publication: string; // ex.: 'Medium pessoal' | 'Engenharia Qive'
  readTimeMinutes?: number;
  categories: string[];
}
```

## 6. Plano de Validação e Testes

1. Testes unitários do módulo `medium-rss` cobrindo parsing XML/CDATA, limpeza de HTML, extração de resumo, deduplicação entre feeds, ordenação decrescente e fallback em caso de falha de rede.
2. Verificação de tipos (`tsc --noEmit`), lint (`npm run lint`) e build de produção (`npm run build`).
3. Execução local (`npm run dev` / `npm run start`) e inspeção visual no navegador em desktop e mobile, validando links, carregamento da foto de perfil, renderização dos artigos do Medium e ausência de erros no console.
