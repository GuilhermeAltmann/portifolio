import { ABOUT_DATA } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="sobre" className="section-band">
      <div className="shell split-grid">
        <p className="label section-eyebrow">{ABOUT_DATA.eyebrow}</p>

        <div className="about-body">
          <h2 className="section-title">{ABOUT_DATA.heading}</h2>

          <div className="prose-stack">
            {ABOUT_DATA.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="highlights-grid">
            {ABOUT_DATA.highlights.map((item) => (
              <div key={item.value} className="highlight-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="topics" role="list" aria-label="Áreas de atuação">
            {ABOUT_DATA.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
