import {
  MEDIUM_SOURCES,
  type MediumArticle,
} from "@/data/articles-fallback";
import { formatArticleDate } from "@/services/medium-rss";

interface ArticlesSectionProps {
  articles: readonly MediumArticle[];
}

export function ArticlesSection({ articles }: ArticlesSectionProps) {
  return (
    <section id="artigos" className="section-band">
      <div className="shell">
        <div className="section-header-row">
          <div>
            <p className="label section-eyebrow">Escrita técnica · Medium</p>
            <h2 className="section-title">Artigos publicados</h2>
          </div>

          <div className="profile-links" aria-label="Perfis no Medium">
            {MEDIUM_SOURCES.map((source) => (
              <a
                key={source.handle}
                href={source.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-pill"
              >
                <span className="profile-pill-text">
                  <span>{source.handle}</span>
                  <span className="pill-sub"> · {source.label}</span>
                </span>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        <ol className="entries" role="list">
          {articles.map((article) => {
            const formattedDate = formatArticleDate(article.publishedAt);
            const isQive = article.publication === "Engenharia Qive";

            return (
              <li key={article.id} className="entry-item">
                <article className="entry-grid">
                  <div className="entry-meta-col">
                    <span
                      className={`source-badge ${isQive ? "source-badge-accent" : ""}`}
                    >
                      {article.publication}
                    </span>
                    <div className="entry-meta-details">
                      {formattedDate ? (
                        <time dateTime={article.publishedAt}>
                          {formattedDate}
                        </time>
                      ) : null}
                      {article.readTimeMinutes ? (
                        <span>{article.readTimeMinutes} min de leitura</span>
                      ) : null}
                      <span className="meta-handle">{article.sourceHandle}</span>
                    </div>
                  </div>

                  <div className="entry-content-col">
                    <h3 className="entry-title">
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="entry-link"
                      >
                        <span>{article.title}</span>
                        <span className="entry-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    </h3>

                    {article.excerpt ? (
                      <p className="entry-description">{article.excerpt}</p>
                    ) : null}

                    {article.categories.length > 0 ? (
                      <ul
                        className="article-tags"
                        role="list"
                        aria-label="Tópicos do artigo"
                      >
                        {article.categories.map((category) => (
                          <li key={category}>{category}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
