import Image from "next/image";
import { SITE_CONFIG } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="hero-section">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-live">
            <span className="eyebrow-dot" aria-hidden="true" />
            {SITE_CONFIG.eyebrow}
          </p>

          <h1 id="conteudo-principal" tabIndex={-1} className="hero-title">
            Guilherme
            <br />
            Altmann
            <span className="dot" aria-hidden="true">
              .
            </span>
          </h1>

          <p className="hero-tagline">{SITE_CONFIG.tagline}</p>

          <div className="hero-actions">
            <a href="#artigos" className="btn btn-primary">
              <span>Ler artigos no Medium</span>
              <span className="arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a href="#projetos" className="btn btn-secondary">
              <span>Explorar projetos</span>
              <span className="arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <span>LinkedIn</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>

        <figure className="portrait">
          <div className="portrait-frame">
            <Image
              src={SITE_CONFIG.portraitSrc}
              alt={SITE_CONFIG.portraitAlt}
              width={1080}
              height={1080}
              priority
              fetchPriority="high"
              sizes="(max-width: 780px) calc(100vw - 36px), 420px"
              className="portrait-img"
            />
          </div>
          <figcaption className="portrait-caption">
            <span>{SITE_CONFIG.locationCity}</span>
            <span>{SITE_CONFIG.locationCountry}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
