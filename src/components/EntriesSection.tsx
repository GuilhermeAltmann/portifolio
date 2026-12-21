import Link from "next/link";
import type { EditorialEntry } from "@/data/portfolio";

interface EntriesSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  entries: readonly EditorialEntry[];
  footerLink?: {
    label: string;
    href: string;
  };
}

export function EntriesSection({
  id,
  eyebrow,
  heading,
  entries,
  footerLink,
}: EntriesSectionProps) {
  return (
    <section id={id} className="section-band">
      <div className="shell">
        <div className="section-header-row">
          <div>
            <p className="label section-eyebrow">{eyebrow}</p>
            <h2 className="section-title">{heading}</h2>
          </div>

          {footerLink ? (
            <a
              href={footerLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-external-link"
            >
              <span>{footerLink.label}</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ) : null}
        </div>

        <ul className="entries" role="list">
          {entries.map((entry) => (
            <li key={entry.href} className="entry-item">
              <article className="entry-grid">
                <div className="entry-meta-col">
                  {entry.badge ? (
                    <span
                      className={`source-badge ${entry.isInternal ? "source-badge-accent" : ""}`}
                    >
                      {entry.badge}
                    </span>
                  ) : null}
                  <p className="label entry-meta-text">{entry.meta}</p>
                </div>

                <div className="entry-content-col">
                  <h3 className="entry-title">
                    {entry.isInternal ? (
                      <Link href={entry.href} className="entry-link">
                        <span>{entry.title}</span>
                        <span className="entry-arrow entry-arrow-inline" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    ) : (
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="entry-link"
                      >
                        <span>{entry.title}</span>
                        <span className="entry-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    )}
                  </h3>
                  <p className="entry-description">{entry.description}</p>

                  {entry.ctaLabel && entry.isInternal ? (
                    <div className="entry-cta-row">
                      <Link href={entry.href} className="inline-external-link">
                        <span>{entry.ctaLabel}</span>
                        <span className="arrow" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </div>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
