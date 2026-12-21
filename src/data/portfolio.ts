import { MEDIUM_SOURCES } from "./articles-fallback";

export interface NavItem {
  label: string;
  href: string;
}

export interface EditorialEntry {
  meta: string;
  title: string;
  description: string;
  href: string;
  badge?: string;
  isInternal?: boolean;
  ctaLabel?: string;
}

export interface MentorshipSession {
  meta: string;
  eventBadge: string;
  title: string;
  schedule: string;
  description: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "Guilherme Altmann",
  fullName: "Guilherme Pires Altmann",
  brandMark: "GA",
  title: "Guilherme Altmann — Engenharia de software e arquitetura de soluções",
  description:
    "Guilherme Altmann, engenheiro de software sênior na Qive e especialista em arquitetura de soluções com mais de 12 anos projetando sistemas críticos em produção. Artigos no Medium, projetos open source, palestras no TDC e mentorias de carreira.",
  eyebrow: "Engenheiro de software sênior na Qive",
  tagline:
    "Especialista em arquitetura de soluções com mais de 12 anos projetando sistemas críticos em produção. Desenvolvo sistemas backend e exploro como aplicar inteligência artificial com segurança em produtos reais.",
  locationCity: "Porto Alegre, RS",
  locationCountry: "Brasil",
  portraitSrc: "/images/guilherme.jpg",
  portraitAlt: "Retrato de Guilherme Altmann usando óculos",
  links: {
    linkedin: "https://www.linkedin.com/in/galtmann/",
    github: "https://github.com/GuilhermeAltmann",
    mediumPrimary: MEDIUM_SOURCES[0].profileUrl,
    mediumSecondary: MEDIUM_SOURCES[1].profileUrl,
  },
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Sobre", href: "#sobre" },
  { label: "Artigos", href: "#artigos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Palestras", href: "#palestras" },
  { label: "Mentoria", href: "#mentoria" },
  { label: "Contato", href: "#contato" },
] as const;

export const ABOUT_DATA = {
  eyebrow: "Sobre mim",
  heading: "Arquitetura de soluções",
  paragraphs: [
    "Na Qive, atuo com desenvolvimento backend e decisões de arquitetura. Ao longo de mais de 12 anos projetando sistemas críticos em produção, meu foco tem sido traduzir necessidades do negócio em decisões técnicas sólidas e sistemas preparados para evoluir e lidar com falhas reais.",
    "Em artigos no Medium, projetos de código aberto e palestras, compartilho o que estudo e aplico sobre resiliência de sistemas, automação de engenharia, ferramentas para agentes de IA e testes de segurança e qualidade em produtos com modelos de linguagem.",
  ],
  highlights: [
    { value: "+12 anos", label: "Sistemas críticos em produção" },
    { value: "Qive", label: "Backend & arquitetura de soluções" },
    { value: "TDC", label: "Palestrante & mentor da comunidade" },
  ],
  topics: [
    "Engenharia backend",
    "Arquitetura de soluções",
    "IA aplicada",
    "Resiliência em produção",
  ],
} as const;

export const PROJECTS_DATA = {
  id: "projetos",
  eyebrow: "Projetos",
  heading: "Código aberto e ferramentas para engenharia",
  footerLink: {
    label: "Ver outros repositórios no GitHub",
    href: SITE_CONFIG.links.github,
  },
  entries: [
    {
      meta: "Aplicativo desktop · Rust + Iced 0.14",
      badge: "v0.0.1 · Prints & Downloads",
      title: "New Git — Visual Git Control Center",
      description:
        "Cliente Git desktop multiplataforma 100% em Rust com árvore DAG em GPU, projetado para supervisionar agentes de IA em tempo real com Radar de Agentes, Session Range Review (Blast Radius + Squash/Rollback), Worktrees em multi-abas e Time-Machine de reflog.",
      href: "/projetos/new-git",
      isInternal: true,
      ctaLabel: "Explorar página, prints e downloads",
    },
    {
      meta: "Engine de containers · Go & C",
      badge: "Documentação interativa",
      title: "Navio — Container Engine & Runtime",
      description:
        "Engine e runtime de containers construída do zero: runtime de baixo nível em C (conves) com isolamento via namespaces, pivot_root, cgroups v2, capabilities e seccomp, integrado à CLI e orquestrador em Go (navio) com OCI Registry v2, OverlayFS, Dockerfile builder, volumes e compose.",
      href: "https://navio-puce.vercel.app",
    },
    {
      meta: "Projeto pessoal · Código aberto",
      title: "Agente de refinamento",
      description:
        "Três skills para Codex e Claude Code que ajudam a refinar iniciativas de produto e engenharia. O agente faz perguntas, consulta as fontes disponíveis e gera um roadmap para Produto ou uma especificação técnica para Engenharia.",
      href: "https://github.com/GuilhermeAltmann/agente-refinamento",
    },
    {
      meta: "Projeto pessoal · Código aberto",
      title: "my-skills-ia",
      description:
        "Guias modulares para orientar agentes de IA em tarefas de engenharia, como revisão de código, testes de API e organização da arquitetura de um projeto.",
      href: "https://github.com/GuilhermeAltmann/my-skills-ia",
    },
  ] satisfies readonly EditorialEntry[],
} as const;

export const TALKS_DATA = {
  id: "palestras",
  eyebrow: "Palestras",
  heading: "Comunidade e eventos técnicos",
  entries: [
    {
      meta: "Palestra · TDC Florianópolis 2026",
      title: "Design for Failure",
      description:
        "Como projetar sistemas para lidar com falhas em produção, incluindo instabilidade de rede, limites de bancos de dados e indisponibilidade de serviços externos.",
      href: "https://thedevconf.com/tdc/2026/florianopolis/trilha-arquitetura-de-solucoes",
    },
    {
      meta: "Palestra · TDC no Rec’n’Play 2026",
      title: "Meu chatbot está vazando dados?",
      description:
        "Como testar o isolamento de dados entre usuários e avaliar a qualidade de respostas em aplicações com modelos de linguagem.",
      href: "https://imasters.com.br/especial/tdc-stage-at-rec-n-play-2026/c/jn7at7gjnx3ysrmyr2dgymaqkh8j2ggj",
    },
  ] satisfies readonly EditorialEntry[],
} as const;

export const MENTORSHIP_DATA = {
  id: "mentoria",
  eyebrow: "Mentoria",
  heading: "Mentoria de carreira em tecnologia",
  featuredSessions: [
    {
      meta: "Mentoria presencial · TDC X Porto Alegre 2026",
      eventBadge: "Mentor | Participação Especial Qive",
      title:
        "O Código é a Parte Fácil: Desenvolvendo Soft Skills para Escalar sua Carreira",
      schedule: "10 de dezembro · 16h40 às 17h30 · Porto Alegre, RS",
      description:
        "Sessão presencial de mentoria realizada no TDC X Porto Alegre em representação à Qive, explorando como comunicação clara, alinhamento com produto, influência técnica e soft skills destravam a evolução na carreira em engenharia de software.",
      href: "https://tdcxpoa.com.br",
    },
  ] satisfies readonly MentorshipSession[],
  details: [
    {
      label: "Temas da mentoria",
      text: "Estou disponível para mentorias de carreira. Podemos conversar sobre como dar os primeiros passos em engenharia de software, desenvolver soft skills para crescer na carreira técnica ou direcionar sua trajetória para arquitetura de soluções.",
    },
    {
      label: "Como começar",
      text: "Me envie uma mensagem no LinkedIn com um pouco sobre seu momento profissional e o que você gostaria de trabalhar na mentoria.",
    },
  ],
  ctaLabel: "Falar sobre mentoria no LinkedIn",
  ctaHref: SITE_CONFIG.links.linkedin,
} as const;

export const CONTACT_DATA = {
  id: "contato",
  eyebrow: "Contato",
  heading: "Vamos conversar?",
  description:
    "Me encontre no LinkedIn para trocar ideias sobre engenharia de software, arquitetura de soluções, IA aplicada ou mentorias de carreira — e acompanhe meus textos nos meus perfis do Medium.",
  primaryCta: {
    label: "Conectar no LinkedIn",
    href: SITE_CONFIG.links.linkedin,
  },
  secondaryLinks: [
    {
      label: "Medium (@altmannguilherme)",
      href: SITE_CONFIG.links.mediumPrimary,
    },
    {
      label: "Medium (@guilherme.altmann)",
      href: SITE_CONFIG.links.mediumSecondary,
    },
    {
      label: "GitHub (@GuilhermeAltmann)",
      href: SITE_CONFIG.links.github,
    },
  ],
} as const;
