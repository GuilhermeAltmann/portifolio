export type MediumHandle = "@altmannguilherme" | "@guilherme.altmann";

export interface MediumFeedSource {
  handle: MediumHandle;
  label: string;
  profileUrl: string;
  feedUrl: string;
  defaultPublication: string;
}

export interface MediumArticle {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  publishedAt: string;
  sourceHandle: MediumHandle;
  publication: string;
  readTimeMinutes?: number;
  categories: string[];
}

export const MEDIUM_SOURCES: readonly MediumFeedSource[] = [
  {
    handle: "@altmannguilherme",
    label: "Medium pessoal",
    profileUrl: "https://medium.com/@altmannguilherme",
    feedUrl: "https://medium.com/feed/@altmannguilherme",
    defaultPublication: "Medium pessoal",
  },
  {
    handle: "@guilherme.altmann",
    label: "Engenharia Qive",
    profileUrl: "https://medium.com/@guilherme.altmann",
    feedUrl: "https://medium.com/feed/@guilherme.altmann",
    defaultPublication: "Engenharia Qive",
  },
] as const;

export const FALLBACK_MEDIUM_ARTICLES: readonly MediumArticle[] = [
  {
    id: "https://medium.com/p/0ef2e0867a34",
    title:
      "O Dia em que a Internet Quase Entrou em Pânico: Computadores Quânticos, RSA e a Corrida Pós-Quântica",
    excerpt:
      "Entre boatos virais de quebra do RSA-2048, estimativas cada vez menores de qubits e alertas da NSA, entenda como a computação quântica ameaça a segurança digital atual — e como a criptografia pós-quântica já está trocando o motor do avião em pleno voo.",
    url: "https://medium.com/@altmannguilherme/o-dia-em-que-a-internet-quase-entrou-em-p%C3%A2nico-computadores-qu%C3%A2nticos-rsa-e-a-corrida-0ef2e0867a34",
    publishedAt: "2026-12-08T02:28:44.000Z",
    sourceHandle: "@altmannguilherme",
    publication: "Medium pessoal",
    readTimeMinutes: 9,
    categories: ["Criptografia", "Computação Quântica", "Segurança"],
  },
  {
    id: "https://medium.com/p/ce86ec76360e",
    title:
      "Como sair do code review tradicional e migrar para o modelo automatizado",
    excerpt:
      "Deixar de tratar a revisão de código como uma checagem tardia pós-PR e passar a enxergá-la como um verificador contínuo durante a escrita — combinando verificações automatizadas e revisão humana no que realmente importa.",
    url: "https://medium.com/@altmannguilherme/como-sair-do-code-review-tradicional-e-migrar-para-o-modelo-automatizado-ce86ec76360e",
    publishedAt: "2026-11-30T18:55:24.000Z",
    sourceHandle: "@altmannguilherme",
    publication: "Medium pessoal",
    readTimeMinutes: 9,
    categories: ["Engenharia de Software", "Code Review"],
  },
  {
    id: "https://medium.com/p/759d0042c5ac",
    title:
      "Seu chatbot não decide quem é o cliente: o que levei para o TDC Stage no REC’n’Play 2026",
    excerpt:
      "Isolamento de dados, prompt injection e avaliação de qualidade em chatbots com LLM — contados com mais calma do que cabe numa palestra.",
    url: "https://medium.com/engenharia-arquivei/seu-chatbot-n%C3%A3o-decide-quem-%C3%A9-o-cliente-o-que-levei-para-o-tdc-stage-no-recn-play-2026-759d0042c5ac",
    publishedAt: "2026-11-23T18:52:06.000Z",
    sourceHandle: "@guilherme.altmann",
    publication: "Engenharia Qive",
    readTimeMinutes: 10,
    categories: ["IA Aplicada", "LLMs", "Segurança"],
  },
] as const;
