import {
  FALLBACK_MEDIUM_ARTICLES,
  MEDIUM_SOURCES,
  type MediumArticle,
  type MediumFeedSource,
} from "../data/articles-fallback.ts";

const FETCH_TIMEOUT_MS = 4000;
const EXCERPT_MAX_LENGTH = 220;

const HTML_ENTITY_MAP: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  mdash: "—",
  ndash: "–",
  rsquo: "’",
  lsquo: "‘",
  rdquo: "”",
  ldquo: "“",
  hellip: "…",
};

export function decodeHtmlEntities(input: string): string {
  return input.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (match, entity: string) => {
    if (entity.startsWith("#x") || entity.startsWith("#X")) {
      const codePoint = Number.parseInt(entity.slice(2), 16);
      return Number.isNaN(codePoint) ? match : String.fromCodePoint(codePoint);
    }
    if (entity.startsWith("#")) {
      const codePoint = Number.parseInt(entity.slice(1), 10);
      return Number.isNaN(codePoint) ? match : String.fromCodePoint(codePoint);
    }
    return HTML_ENTITY_MAP[entity.toLowerCase()] ?? match;
  });
}

function unwrapCdata(raw: string): string {
  const trimmed = raw.trim();
  const cdataMatch = trimmed.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return cdataMatch ? cdataMatch[1] : trimmed;
}

function extractTagContent(xml: string, tagName: string): string | null {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, "i");
  const match = xml.match(regex);
  return match ? unwrapCdata(match[1]) : null;
}

function extractAllTags(xml: string, tagName: string): string[] {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, "gi");
  const values: string[] = [];
  for (const match of xml.matchAll(regex)) {
    const cleaned = decodeHtmlEntities(unwrapCdata(match[1])).trim();
    if (cleaned) values.push(cleaned);
  }
  return values;
}

export function cleanArticleUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    parsed.searchParams.delete("source");
    return parsed.toString();
  } catch {
    return trimmed;
  }
}

function stripHtmlToText(html: string): string {
  const withoutMedia = html
    .replace(/<figure[\s\S]*?<\/figure>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ");
  const withoutTags = withoutMedia.replace(/<[^>]+>/g, " ");
  return decodeHtmlEntities(withoutTags).replace(/\s+/g, " ").trim();
}

function truncateAtWordBoundary(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[.,;:\-—]+$/, "").trim()}…`;
}

export function extractExcerptFromHtml(html: string): string {
  const cleanedHtml = html.replace(/<figure[\s\S]*?<\/figure>/gi, " ");
  const blockMatches = cleanedHtml.matchAll(/<(?:p|h4|li)[^>]*>([\s\S]*?)<\/(?:p|h4|li)>/gi);

  for (const match of blockMatches) {
    const candidate = stripHtmlToText(match[1]);
    if (candidate.length >= 45 && !/^continue reading on/i.test(candidate)) {
      return truncateAtWordBoundary(candidate, EXCERPT_MAX_LENGTH);
    }
  }

  const fallbackText = stripHtmlToText(cleanedHtml);
  return fallbackText ? truncateAtWordBoundary(fallbackText, EXCERPT_MAX_LENGTH) : "";
}

function estimateReadTimeMinutes(html: string): number | undefined {
  const plainText = stripHtmlToText(html);
  const words = plainText.split(/\s+/).filter(Boolean).length;
  if (words < 80) return undefined;
  return Math.max(1, Math.round(words / 220));
}

function resolvePublication(articleUrl: string, source: MediumFeedSource): string {
  if (articleUrl.includes("/engenharia-arquivei/")) {
    return "Engenharia Qive";
  }
  return source.defaultPublication;
}

const LOWERCASE_WORDS = new Set(["da", "de", "do", "das", "dos", "e", "em", "na", "no", "para", "por"]);

function formatCategoryLabel(raw: string): string {
  return raw
    .trim()
    .split(/[-\s]+/)
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLocaleLowerCase("pt-BR");
      if (index > 0 && LOWERCASE_WORDS.has(lower)) {
        return lower;
      }
      return lower.charAt(0).toLocaleUpperCase("pt-BR") + lower.slice(1);
    })
    .join(" ");
}

export function normalizeArticleId(guidOrUrl: string): string {
  const clean = cleanArticleUrl(guidOrUrl);
  const mediumIdMatch = clean.match(/(?:\/p\/|-|\/)([a-f0-9]{10,16})(?:$|[/?#])/i);
  if (mediumIdMatch) {
    return `https://medium.com/p/${mediumIdMatch[1].toLowerCase()}`;
  }
  return clean.toLowerCase();
}

export function parseMediumRssXml(
  xml: string,
  source: MediumFeedSource
): MediumArticle[] {
  const itemMatches = xml.matchAll(/<item>([\s\S]*?)<\/item>/gi);
  const articles: MediumArticle[] = [];

  for (const match of itemMatches) {
    const itemXml = match[1];
    const rawTitle = extractTagContent(itemXml, "title");
    const rawLink = extractTagContent(itemXml, "link");
    const rawGuid = extractTagContent(itemXml, "guid");
    const rawPubDate = extractTagContent(itemXml, "pubDate");
    const rawContent =
      extractTagContent(itemXml, "content:encoded") ??
      extractTagContent(itemXml, "description") ??
      "";

    if (!rawTitle || !rawLink) continue;

    const url = cleanArticleUrl(decodeHtmlEntities(rawLink));
    const title = decodeHtmlEntities(rawTitle).replace(/\s+/g, " ").trim();
    const parsedDate = rawPubDate ? new Date(rawPubDate) : new Date(0);
    const publishedAt = Number.isNaN(parsedDate.getTime())
      ? new Date(0).toISOString()
      : parsedDate.toISOString();

    const categories = extractAllTags(itemXml, "category")
      .slice(0, 3)
      .map(formatCategoryLabel);

    articles.push({
      id: normalizeArticleId(rawGuid ?? url),
      title,
      excerpt: extractExcerptFromHtml(rawContent),
      url,
      publishedAt,
      sourceHandle: source.handle,
      publication: resolvePublication(url, source),
      readTimeMinutes: estimateReadTimeMinutes(rawContent),
      categories,
    });
  }

  return articles;
}

function mergeWithCuratedFallback(
  fetched: MediumArticle[],
  fallbackArticles: readonly MediumArticle[]
): MediumArticle[] {
  const curatedById = new Map<string, MediumArticle>(
    fallbackArticles.map((article) => [normalizeArticleId(article.id), article])
  );
  const byId = new Map<string, MediumArticle>();

  for (const article of fetched) {
    const key = normalizeArticleId(article.id);
    const curated = curatedById.get(key);

    if (curated) {
      const titleWasTruncated = article.title.endsWith("…") || article.title.endsWith("...");
      byId.set(key, {
        ...article,
        id: key,
        title: titleWasTruncated ? curated.title : article.title,
        excerpt: curated.excerpt || article.excerpt,
        readTimeMinutes: curated.readTimeMinutes ?? article.readTimeMinutes,
        categories:
          article.categories.length > 0 ? article.categories : curated.categories,
      });
    } else if (!byId.has(key)) {
      byId.set(key, { ...article, id: key });
    }
  }

  for (const fallback of fallbackArticles) {
    const key = normalizeArticleId(fallback.id);
    if (!byId.has(key)) {
      byId.set(key, { ...fallback, id: key });
    }
  }

  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

type FetchLike = (
  input: string,
  init?: RequestInit & { next?: { revalidate?: number } }
) => Promise<Response>;

async function fetchSingleFeed(
  source: MediumFeedSource,
  fetchImpl: FetchLike
): Promise<MediumArticle[]> {
  const response = await fetchImpl(source.feedUrl, {
    headers: {
      Accept: "application/rss+xml, application/xml, text/xml;q=0.9",
      "User-Agent": "GuilhermeAltmannPortfolio/1.0 (+https://github.com/GuilhermeAltmann)",
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Medium RSS returned HTTP ${response.status} for ${source.handle}`);
  }

  const xml = await response.text();
  return parseMediumRssXml(xml, source);
}

export async function getMediumArticles(options?: {
  sources?: readonly MediumFeedSource[];
  fallback?: readonly MediumArticle[];
  fetchImpl?: FetchLike;
}): Promise<MediumArticle[]> {
  const sources = options?.sources ?? MEDIUM_SOURCES;
  const fallback = options?.fallback ?? FALLBACK_MEDIUM_ARTICLES;
  const fetchImpl = options?.fetchImpl ?? (fetch as FetchLike);

  const results = await Promise.allSettled(
    sources.map((source) => fetchSingleFeed(source, fetchImpl))
  );

  const fetchedArticles: MediumArticle[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      fetchedArticles.push(...result.value);
    }
  }

  return mergeWithCuratedFallback(fetchedArticles, fallback);
}

const ptBrDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

export function formatArticleDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return ptBrDateFormatter.format(date).replace(/\./g, "");
}
