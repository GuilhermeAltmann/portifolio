# Design Spec: Adição do Projeto Navio e Página Dedicada New Git (`/projetos/new-git`)

- **Autor**: Agente de IA / Guilherme Altmann
- **Data**: 2026-12-20
- **Status**: Aprovado

## 1. Contexto e Motivação

Expandir a seção de projetos do portfólio de **Guilherme Altmann** com dois projetos autorais de engenharia de sistemas:

1. **Navio (`GuilhermeAltmann/navio`)**: engine e runtime de containers construída do zero combinando runtime de baixo nível em C (`conves`) com CLI/orquestrador em Go (`navio`), apontando para `https://navio-puce.vercel.app` (com acesso público liberado na Vercel).
2. **New Git (`GuilhermeAltmann/new-git`)**: Visual Git Control Center multiplataforma 100% em Rust + Iced 0.14 focado na supervisão e auditoria de agentes de IA trabalhando em repositórios Git em tempo real — apresentado em uma **página dedicada (`/projetos/new-git`)** com prints reais das funcionalidades de IA e download direto dos builds `v0.0.1` hospedados em **Vercel Blob público** (mantendo o código-fonte do repositório `new-git` privado).

## 2. Requisitos de Negócio e Sucesso

1. **Home (`#projetos`)**:
   - Exibir **New Git** (link interno para `/projetos/new-git` com destaque editorial) e **Navio** (link externo para `https://navio-puce.vercel.app`), mantendo `Agente de refinamento` e `my-skills-ia`.
   - Suportar links internos (`next/link`) e externos (`target="_blank"`) no componente `EntriesSection`.
2. **Página dedicada `/projetos/new-git`**:
   - Coesa com a identidade visual editorial do portfólio (papel `#f7f5ef`, tinta `#1a1921`, índigo `#4e35b3`, roxo profundo `#282054`, lavanda `#ded6fb`).
   - Foco narrativo e visual nos recursos feitos para a era de agentes de IA:
     - **Radar de Agentes ao Vivo + Hot Files (`🔥`)**;
     - **Session Range Review (`Shift+Click`) & Blast Radius + Checklist `[✓]` + Squash/Rollback**;
     - **Git Worktrees de 1ª Classe & Multi-Abas em Paralelo**;
     - **Time-Machine (Reflog Visual) & Motor Lock-Safe (`.git/index.lock`)**.
   - **Galeria de prints reais** capturados diretamente do binário `new-git` (`v0.0.1`), otimizados em `public/images/new-git/`, com visualização ampliada via `<dialog>` nativo acessível.
   - **Painel de downloads `v0.0.1`** com auto-detecção do sistema operacional (macOS Apple Silicon, macOS Intel, Linux x86_64, Windows x86_64), tamanho dos pacotes, hash **SHA-256 copiável** com feedback acessível e notas de instalação.
3. **Distribuição via Vercel Blob**:
   - Store público `new-git-releases` conectado ao projeto `portifolio` na Vercel.
   - Upload dos instaladores oficiais compilados pelo workflow `v0.0.1` (run `50684843277`), sem incluir binários no repositório Git do portfólio.
4. **Qualidade & SEO**:
   - Metadata dedicada (title, description, Open Graph com print do New Git) e rota adicionada ao `sitemap.ts`.
   - Testes unitários cobrindo detecção de plataforma/arquitetura e formatação de metadados de download.

## 3. Abordagem Proposta e Arquitetura

- **Rota App Router**: `src/app/projetos/new-git/page.tsx` (Server Component estático com metadata própria).
- **Componentes puros e modulares**:
  - `src/components/NewGitGallery.tsx` — galeria interativa com `<dialog>` nativo (`showModal()` / `closedby="any"` / botão fechar explícito) para inspecionar prints em alta resolução.
  - `src/components/NewGitDownloads.tsx` — client component enxuto para detectar SO/arquitetura do visitante (destacando o build recomendado), listar todas as plataformas e copiar SHA-256 com live region acessível (`aria-live="polite"`).
  - `src/components/EntriesSection.tsx` — atualizado para suportar rotas internas via `next/link` (seta `→`) e rotas externas (seta `↗`), além de badge opcional.
- **Módulo de domínio testável**:
  - `src/lib/platform.ts` + `src/lib/platform.test.ts` — lógica pura para detectar `macos-arm64`, `macos-x86_64`, `linux-x86_64` ou `windows-x86_64` a partir de `userAgentData` / `userAgent` e formatar tamanhos de arquivo.
- **Dados centralizados**:
  - `src/data/new-git.ts` — metadados de versão (`v0.0.1`), pilares de IA, lista de screenshots, URLs públicas do Vercel Blob, tamanhos e SHA-256 reais.

## 4. Plano de Validação

1. Verificar acesso público de `https://navio-puce.vercel.app` e dos links de download no Vercel Blob (HTTP 200).
2. Executar `npm test`, `npm run typecheck`, `npm run lint` e `npm run build`.
3. Inspecionar `/` e `/projetos/new-git` no navegador (desktop e mobile), testando abertura/fechamento do `<dialog>` de prints, destaque de plataforma e cópia de SHA-256.
