import { MENTORSHIP_DATA } from "@/data/portfolio";

export function MentorshipSection() {
  return (
    <section id={MENTORSHIP_DATA.id} className="section-band">
      <div className="shell">
        <div className="section-header-row">
          <div>
            <p className="label section-eyebrow">{MENTORSHIP_DATA.eyebrow}</p>
            <h2 className="section-title">{MENTORSHIP_DATA.heading}</h2>
          </div>
        </div>

        <div className="mentorship-featured-list">
          {MENTORSHIP_DATA.featuredSessions.map((session) => (
            <article key={session.title} className="mentorship-callout">
              <div className="entry-grid">
                <div className="entry-meta-col">
                  <span className="source-badge source-badge-accent">
                    {session.eventBadge}
                  </span>
                  <div className="entry-meta-details">
                    <span>{session.meta}</span>
                    <span>{session.schedule}</span>
                  </div>
                </div>

                <div className="entry-content-col">
                  <h3 className="entry-title">
                    <a
                      href={session.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="entry-link"
                    >
                      <span>{session.title}</span>
                      <span className="entry-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </h3>
                  <p className="entry-description">{session.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <dl className="entries mentorship-details">
          {MENTORSHIP_DATA.details.map((item) => (
            <div key={item.label} className="entry-item">
              <div className="entry-grid">
                <dt className="label entry-meta-text">{item.label}</dt>
                <dd className="entry-description mentorship-detail-text">
                  {item.text}
                </dd>
              </div>
            </div>
          ))}
        </dl>

        <div className="mentorship-cta">
          <a
            href={MENTORSHIP_DATA.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>{MENTORSHIP_DATA.ctaLabel}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
