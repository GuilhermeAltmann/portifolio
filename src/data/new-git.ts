import type { PlatformId } from "@/lib/platform";

export interface NewGitPillar {
  number: string;
  tag: string;
  title: string;
  description: string;
  highlights: readonly string[];
}

export interface NewGitScreenshot {
  id: string;
  src: string;
  width: number;
  height: number;
  badge: string;
  title: string;
  caption: string;
  alt: string;
  featured?: boolean;
}

export interface NewGitDownloadItem {
  id: PlatformId;
  osLabel: string;
  archLabel: string;
  format: string;
  filename: string;
  bytes: number;
  sha256: string;
  downloadUrl: string;
  notes: string;
  secondaryArtifact?: {
    label: string;
    filename: string;
    bytes: number;
    sha256: string;
    downloadUrl: string;
  };
}

export interface NewGitCrate {
  name: string;
  role: string;
  details: string;
}

const BLOB_BASE =
  "https://3wxvhnbrkqhrdp4w.public.blob.vercel-storage.com/new-git/v0.0.1";

export const NEW_GIT_DATA = {
  name: "New Git",
  version: "v0.0.1",
  releasedAt: "20 dez 2026",
  eyebrow: "Aplicativo Desktop · Rust + Iced 0.14 · v0.0.1",
  headline: "New Git.",
  subtitle:
    "Visual Git Control Center 100% em Rust construído para supervisionar, auditar e recuperar em 1 clique o trabalho de agentes de IA (Codex, Claude Code, Cursor) em tempo real — mantendo a clareza de uma árvore DAG em GPU.",
  metrics: [
    { value: "100% Rust", label: "GPU Iced 0.14 + motor híbrido gix" },
    { value: "Lock-safe", label: "Retry automático contra .git/index.lock" },
    { value: "4 builds", label: "macOS ARM64/Intel, Linux e Windows" },
  ],
  aiPillars: [
    {
      number: "01",
      tag: "Supervisão ao vivo",
      title: "Radar de Agentes & Hot Files",
      description:
        "Quando agentes de IA editam dezenas de arquivos em segundos, acompanhar via git status manual não escala. O file watcher compara snapshots continuamente, monta um feed cronológico clicável de eventos e sinaliza com fogo os arquivos recém-tocados no Working Tree.",
      highlights: [
        "Feed cronológico de commits, arquivos, branches e worktrees",
        "Indicador LIVE com contagem de eventos e abertura direta do diff",
        "Badge visual de arquivos quentes no painel WIP",
      ],
    },
    {
      number: "02",
      tag: "Revisão de sessão",
      title: "Session Range Review & Blast Radius",
      description:
        "Agentes costumam produzir múltiplos commits intermediários em uma mesma tarefa. Com Shift+Click na árvore você seleciona o intervalo completo (A..B), inspeciona o Blast Radius agregado para áreas críticas e faz curadoria com checklist antes de dar Squash ou Rollback.",
      highlights: [
        "Alertas automáticos de risco alto: migrations SQL, auth/segurança, CI/infra e manifests",
        "Checklist de revisão por arquivo com progresso consolidado da sessão",
        "Squash de sessão ou rollback (Soft / Mixed) em 1 clique",
      ],
    },
    {
      number: "03",
      tag: "Paralelismo sem conflito",
      title: "Git Worktrees de 1ª Classe & Multi-Abas",
      description:
        "Rodar dois ou três agentes ao mesmo tempo na mesma pasta quebra o working tree. O New Git trata worktrees como cidadãos de primeira classe na sidebar e permite abrir cada workspace em uma aba independente com alerta de atividade em segundo plano.",
      highlights: [
        "Criação e remoção de worktrees direto pela interface",
        "Abas paralelas com watchers independentes e indicador de alterações",
        "Pílulas de worktree renderizadas diretamente sobre os nós da árvore DAG",
      ],
    },
    {
      number: "04",
      tag: "Rede de segurança",
      title: "Time-Machine (Reflog Visual) & Motor Lock-Safe",
      description:
        "Se um agente errar um rebase, reset ou amend, o Time-Machine expõe o reflog completo de HEAD como uma linha do tempo clicável. Por baixo dos panos, toda operação Git usa retry com backoff contra .git/index.lock para conviver sem travar com agentes rodando no terminal.",
      highlights: [
        "Histórico visual do HEAD reflog com Voltar Soft ou Voltar Mixed em 1 clique",
        "Leitura rápida via gix + mutações assíncronas tolerantes a contenção de lock",
        "Visualizador de diff Split / Inline com syntax highlighting nativo (syntect)",
      ],
    },
  ] satisfies readonly NewGitPillar[],
  screenshots: [
    {
      id: "overview-blast-radius",
      src: "/images/new-git/overview-blast-radius.png",
      width: 2560,
      height: 1624,
      badge: "Visão Geral · Worktrees + Blast Radius",
      title: "Árvore DAG em GPU, Multi-Abas de Worktrees e Working Tree ao Vivo",
      caption:
        "Abas paralelas para worktrees de agentes, pílulas inline no grafo DAG, aviso de arquivo sensível na barra WIP, Blast Radius destacando alteração em autenticação e arquivo recém-tocado sinalizado no inspetor.",
      alt: "Tela principal do New Git mostrando abas de worktrees, árvore DAG de commits em GPU com curvas Bezier, badge de arquivo sensível e painel lateral de Blast Radius destacando src/auth/mod.rs.",
      featured: true,
    },
    {
      id: "session-range-review",
      src: "/images/new-git/session-range-review.png",
      width: 2560,
      height: 1624,
      badge: "Shift+Click · Curadoria de Sessão",
      title: "Session Range Review com Blast Radius Agregado e Squash/Rollback",
      caption:
        "Seleção consolidada de 3 commits produzidos por um agente destacando automaticamente riscos em Infra/CI, Migration SQL e Autenticação, além de checklist de revisão e curadoria em 1 clique.",
      alt: "Painel Session Range Review do New Git exibindo intervalo consolidado de 3 commits, alertas altos de Blast Radius para CI, Migration SQL e Autenticação, botões de Squash/Rollback e checklist de arquivos.",
    },
    {
      id: "agent-radar",
      src: "/images/new-git/agent-radar.png",
      width: 2560,
      height: 1624,
      badge: "Tempo Real · File Watcher",
      title: "Radar de Agentes ao Vivo com Atalho Direto para o Diff",
      caption:
        "Drawer inferior capturando em tempo real cada arquivo alterado por agentes em execução, com carimbo de horário, contagem de linhas e botão para abrir o diff imediatamente.",
      alt: "Drawer inferior Radar de Agentes do New Git listando eventos ao vivo em src/llm/guard.rs e src/auth/mod.rs com contagem de linhas e botões Abrir Diff.",
    },
    {
      id: "time-machine",
      src: "/images/new-git/time-machine.png",
      width: 2560,
      height: 1624,
      badge: "Recuperação · Reflog de HEAD",
      title: "Time-Machine Visual para Desfazer Sessões, Rebases e Resets",
      caption:
        "Linha do tempo do reflog de HEAD com 10 pontos recuperáveis e ações diretas de inspeção, Voltar (Soft) e Voltar (Mixed) sem precisar decorar hashes no terminal.",
      alt: "Drawer Time-Machine do New Git listando entradas HEAD@{0} até HEAD@{6} do reflog com botões Ver, Voltar Soft e Voltar Mixed.",
    },
    {
      id: "split-diff",
      src: "/images/new-git/split-diff.png",
      width: 2560,
      height: 1624,
      badge: "Auditoria de Código · syntect",
      title: "Visualizador de Diff Split e Inline com Syntax Highlighting",
      caption:
        "Inspeção lado a lado de código gerado ou modificado por agentes diretamente sobre a árvore e o painel de Blast Radius, com alternância instantânea entre Split e Inline.",
      alt: "Painel de Diff Split do New Git exibindo alterações lado a lado em src/auth/mod.rs com syntax highlighting em Rust.",
    },
  ] satisfies readonly NewGitScreenshot[],
  downloads: [
    {
      id: "macos-arm64",
      osLabel: "macOS (Apple Silicon)",
      archLabel: "M1 / M2 / M3 / M4 · ARM64",
      format: ".dmg",
      filename: "New-Git-v0.0.1-macos-arm64.dmg",
      bytes: 7_343_320,
      sha256:
        "e397b9492eb76c446723863352344feda5d4fd2aa6ba12d800822fce5ebb8599",
      downloadUrl: `${BLOB_BASE}/New-Git-v0.0.1-macos-arm64.dmg?download=1`,
      notes: "Arraste New Git.app para Aplicativos. Build nativo aarch64.",
      secondaryArtifact: {
        label: "Pacote portátil (.tar.gz)",
        filename: "new-git-v0.0.1-macos-arm64.tar.gz",
        bytes: 6_683_810,
        sha256:
          "b35dde793b18a2e4f3f151b29b969368d81f8959d3af543855f60d1396ff17e6",
        downloadUrl: `${BLOB_BASE}/new-git-v0.0.1-macos-arm64.tar.gz?download=1`,
      },
    },
    {
      id: "macos-x86_64",
      osLabel: "macOS (Intel)",
      archLabel: "x86_64",
      format: ".dmg",
      filename: "New-Git-v0.0.1-macos-x86_64.dmg",
      bytes: 7_844_445,
      sha256:
        "ce0f67ca253e1b9b71d4dbd690b5dbcf7a1c104e6a98ba3f7c3fb72e441bef31",
      downloadUrl: `${BLOB_BASE}/New-Git-v0.0.1-macos-x86_64.dmg?download=1`,
      notes: "Imagem .dmg para Macs com processador Intel x86_64.",
    },
    {
      id: "linux-x86_64",
      osLabel: "Linux",
      archLabel: "x86_64 (Wayland / X11)",
      format: ".tar.gz",
      filename: "new-git-v0.0.1-linux-x86_64.tar.gz",
      bytes: 9_716_772,
      sha256:
        "a76483c0caabf8405416393d03f07990db07103a2327079e978e4b433d975131",
      downloadUrl: `${BLOB_BASE}/new-git-v0.0.1-linux-x86_64.tar.gz?download=1`,
      notes: "Binário compilado para x86_64 GNU/Linux com suporte GTK/Wayland.",
    },
    {
      id: "windows-x86_64",
      osLabel: "Windows",
      archLabel: "x86_64 (64-bit)",
      format: ".zip",
      filename: "new-git-v0.0.1-windows-x86_64.zip",
      bytes: 8_268_718,
      sha256:
        "c3ad0b87b5caf9ee0f4cd56be57622f5d7098e6b1e6669baddcd57d1ef258145",
      downloadUrl: `${BLOB_BASE}/new-git-v0.0.1-windows-x86_64.zip?download=1`,
      notes: "Extraia o arquivo .zip e execute new-git.exe.",
    },
  ] satisfies readonly NewGitDownloadItem[],
  checksumsUrl: `${BLOB_BASE}/SHA256SUMS.txt`,
  macosGatekeeperCommand: 'xattr -cr "/Applications/New Git.app"',
  crates: [
    {
      name: "git-core",
      role: "Motor Git híbrido",
      details:
        "Leitura de alta performance via gix (DAG, refs, worktrees, reflog, diffs com similar) e mutações assíncronas lock-safe com retry/backoff.",
    },
    {
      name: "graph-layout",
      role: "Topologia & virtualização O(1)",
      details:
        "Alocação determinística de swimlanes coloridas, curvas Bezier cúbicas e nó virtual WIP conectado ao HEAD.",
    },
    {
      name: "ai-bridge",
      role: "Radar, Snapshots & Blast Radius",
      details:
        "File watcher com debounce, diff de snapshots para eventos ao vivo e classificação automática de arquivos críticos.",
    },
    {
      name: "app-ui",
      role: "Interface nativa GPU (Iced 0.14)",
      details:
        "Canvas customizado em GPU, multi-abas paralelas, drawers de Radar/Time-Machine e visualizador de diff com syntect.",
    },
  ] satisfies readonly NewGitCrate[],
} as const;
