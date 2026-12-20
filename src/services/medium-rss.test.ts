import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  FALLBACK_MEDIUM_ARTICLES,
  MEDIUM_SOURCES,
} from "../data/articles-fallback.ts";
import {
  cleanArticleUrl,
  formatArticleDate,
  getMediumArticles,
  normalizeArticleId,
  parseMediumRssXml,
} from "./medium-rss.ts";

const SAMPLE_RSS_PERSONAL = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:content="http://purl.org/rss/1.0/modules/content/" version="2.0">
  <channel>
    <title>Stories by Guilherme Pires Altmann on Medium</title>
    <item>
      <title><![CDATA[O Dia em que a Internet Quase Entrou em Pânico: Computadores Quânticos, RSA e a Corrida…]]></title>
      <link>https://medium.com/@altmannguilherme/o-dia-em-que-a-internet-quase-entrou-em-p%C3%A2nico-computadores-qu%C3%A2nticos-rsa-e-a-corrida-0ef2e0867a34?source=rss-123</link>
      <guid isPermaLink="false">https://medium.com/p/0ef2e0867a34</guid>
      <category><![CDATA[criptografia]]></category>
      <category><![CDATA[segurança-da-informação]]></category>
      <pubDate>Tue, 08 Dec 2026 02:28:44 GMT</pubDate>
      <content:encoded><![CDATA[<figure><img src="https://example.com/cover.png" /></figure><p>Entre boatos virais de quebra do RSA-2048 e alertas da NSA, entenda como a computação quântica ameaça a segurança digital atual.</p>]]></content:encoded>
    </item>
    <item>
      <title><![CDATA[Novo artigo publicado depois do deploy]]></title>
      <link>https://medium.com/@altmannguilherme/novo-artigo-abc123456789?source=rss-999</link>
      <guid isPermaLink="false">https://medium.com/p/abc123456789</guid>
      <pubDate>Sat, 19 Dec 2026 15:00:00 GMT</pubDate>
      <content:encoded><![CDATA[<p>Um texto novo publicado diretamente no Medium que deve aparecer no topo da lista automaticamente sem precisar alterar o código do portfólio.</p>]]></content:encoded>
    </item>
  </channel>
</rss>`;

describe("medium-rss service", () => {
  it("strips Medium rss source query params from article URLs", () => {
    const cleaned = cleanArticleUrl(
      "https://medium.com/@altmannguilherme/post-123?source=rss-xyz"
    );
    assert.equal(cleaned, "https://medium.com/@altmannguilherme/post-123");
  });

  it("normalizes Medium article IDs across guid and canonical URLs", () => {
    assert.equal(
      normalizeArticleId("https://medium.com/p/759d0042c5ac"),
      "https://medium.com/p/759d0042c5ac"
    );
    assert.equal(
      normalizeArticleId(
        "https://medium.com/engenharia-arquivei/seu-chatbot-759d0042c5ac?source=rss-1"
      ),
      "https://medium.com/p/759d0042c5ac"
    );
  });

  it("parses CDATA title, categories, clean excerpt, and date from RSS XML", () => {
    const parsed = parseMediumRssXml(SAMPLE_RSS_PERSONAL, MEDIUM_SOURCES[0]);
    assert.equal(parsed.length, 2);
    assert.equal(parsed[0].sourceHandle, "@altmannguilherme");
    assert.equal(parsed[0].publication, "Medium pessoal");
    assert.deepEqual(parsed[0].categories, ["Criptografia", "Segurança da Informação"]);
    assert.ok(parsed[0].excerpt.includes("RSA-2048"));
    assert.equal(parsed[0].url.includes("source=rss"), false);
  });

  it("merges live feeds with curated fallback, restores truncated titles, deduplicates, and sorts newest first", async () => {
    const mockFetch = async (url: string): Promise<Response> => {
      if (url.includes("@altmannguilherme")) {
        return new Response(SAMPLE_RSS_PERSONAL, { status: 200 });
      }
      return new Response("Service unavailable", { status: 503 });
    };

    const articles = await getMediumArticles({
      fetchImpl: mockFetch,
    });

    // 3 fallback articles + 1 brand-new live article = 4 total (deduplicated)
    assert.equal(articles.length, 4);
    assert.equal(articles[0].title, "Novo artigo publicado depois do deploy");
    assert.equal(
      articles[1].title,
      FALLBACK_MEDIUM_ARTICLES[0].title,
      "Truncated RSS title should be restored from curated metadata"
    );
    assert.equal(articles[3].publication, "Engenharia Qive");
  });

  it("returns fallback articles cleanly when all network requests fail", async () => {
    const failingFetch = async (): Promise<Response> => {
      throw new Error("Network unreachable");
    };

    const articles = await getMediumArticles({
      fetchImpl: failingFetch,
    });

    assert.equal(articles.length, FALLBACK_MEDIUM_ARTICLES.length);
    assert.equal(articles[0].id, FALLBACK_MEDIUM_ARTICLES[0].id);
  });

  it("formats ISO dates in pt-BR", () => {
    const formatted = formatArticleDate("2026-12-08T12:00:00.000Z");
    assert.match(formatted, /08.*dez.*2026/i);
  });
});
