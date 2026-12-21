import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { NewGitDownloads } from "@/components/NewGitDownloads";
import { NewGitGallery } from "@/components/NewGitGallery";
import { ProjectHeader } from "@/components/ProjectHeader";
import { NEW_GIT_DATA } from "@/data/new-git";
import { SITE_CONFIG } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${NEW_GIT_DATA.name} (${NEW_GIT_DATA.version}) — ${SITE_CONFIG.name}`,
  description: NEW_GIT_DATA.subtitle,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: `${NEW_GIT_DATA.name} — Visual Git Control Center em Rust para a era de agentes de IA`,
    description: NEW_GIT_DATA.subtitle,
    images: [
      {
        url: "/images/new-git/overview-blast-radius.png",
        width: 2560,
        height: 1624,
        alt: NEW_GIT_DATA.screenshots[0].alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${NEW_GIT_DATA.name} — Visual Git Control Center em Rust`,
    description: NEW_GIT_DATA.subtitle,
    images: ["/images/new-git/overview-blast-radius.png"],
  },
};

export default function NewGitPage() {
  return (
    <>
      <ProjectHeader />

      <main>
        <section id="visao-geral" className="project-hero-section">
          <div className="shell">
            <nav className="breadcrumb" aria-label="Caminho de navegação">
              <ol role="list">
                <li>
                  <Link href="/">Portfólio</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/#projetos">Projetos</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">New Git</li>
              </ol>
            </nav>

            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {NEW_GIT_DATA.eyebrow}
            </p>

            <h1 id="conteudo-principal" tabIndex={-1} className="hero-title">
              New Git
              <span className="dot" aria-hidden="true">
                .
              </span>
            </h1>

            <p className="project-hero-tagline">{NEW_GIT_DATA.subtitle}</p>

            <div className="hero-actions">
              <a href="#downloads" className="btn btn-primary">
                <span>Baixar {NEW_GIT_DATA.version}</span>
                <span className="arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a href="#prints" className="btn btn-secondary">
                <span>Ver prints reais</span>
                <span className="arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
              <Link href="/#projetos" className="btn btn-secondary">
                <span aria-hidden="true">←</span>
                <span>Voltar aos projetos</span>
              </Link>
            </div>

            <dl className="highlights-grid project-metrics">
              {NEW_GIT_DATA.metrics.map((metric) => (
                <div key={metric.value} className="highlight-item">
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="agentes-ia" className="section-band">
          <div className="shell">
            <div className="section-header-row">
              <div>
                <p className="label section-eyebrow">
                  Fluxo de trabalho com agentes de IA
                </p>
                <h2 className="section-title">
                  Supervisão Git feita para código gerado em alta velocidade
                </h2>
              </div>
            </div>

            <ol className="entries" role="list">
              {NEW_GIT_DATA.aiPillars.map((pillar) => (
                <li key={pillar.number} className="entry-item">
                  <article className="entry-grid">
                    <div className="entry-meta-col">
                      <span className="source-badge source-badge-accent">
                        {pillar.number} · {pillar.tag}
                      </span>
                    </div>

                    <div className="entry-content-col">
                      <h3 className="entry-title">{pillar.title}</h3>
                      <p className="entry-description">{pillar.description}</p>
                      <ul className="pillar-bullets" role="list">
                        {pillar.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="prints" className="section-band">
          <div className="shell">
            <div className="section-header-row">
              <div>
                <p className="label section-eyebrow">
                  Capturas reais · {NEW_GIT_DATA.version}
                </p>
                <h2 className="section-title">
                  O New Git supervisionando agentes em ação
                </h2>
              </div>
              <p className="section-aside-note">
                Clique em qualquer captura para ampliar em resolução Retina.
              </p>
            </div>

            <NewGitGallery screenshots={NEW_GIT_DATA.screenshots} />
          </div>
        </section>

        <section id="downloads" className="section-band">
          <div className="shell">
            <div className="section-header-row">
              <div>
                <p className="label section-eyebrow">
                  Download oficial · {NEW_GIT_DATA.version} ·{" "}
                  {NEW_GIT_DATA.releasedAt}
                </p>
                <h2 className="section-title">Baixe o build para o seu sistema</h2>
              </div>
            </div>

            <NewGitDownloads />
          </div>
        </section>

        <section id="arquitetura" className="section-band">
          <div className="shell split-grid">
            <p className="label section-eyebrow">Arquitetura · Rust Workspace</p>

            <div>
              <h2 className="section-title">
                Quatro crates desacopladas para velocidade nativa
              </h2>
              <p className="project-arch-intro">
                Todo o cliente foi estruturado como um workspace Rust modular,
                separando leitura pura do repositório, layout determinístico do
                grafo, inteligência de supervisão de agentes e renderização GPU.
              </p>

              <dl className="crates-grid">
                {NEW_GIT_DATA.crates.map((crate) => (
                  <div key={crate.name} className="crate-card">
                    <dt className="crate-header">
                      <code>{crate.name}</code>
                      <span>{crate.role}</span>
                    </dt>
                    <dd className="crate-details">{crate.details}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="contact-band">
          <div className="shell contact-inner">
            <p className="label contact-eyebrow">Feedback & Contato</p>
            <h2 className="contact-title">Testou o New Git?</h2>
            <p className="contact-description">
              O New Git está em evolução ativa (próximos marcos: drag-and-drop
              na árvore e resolução visual de conflitos 3-way). Me envie seu
              feedback ou ideias pelo LinkedIn.
            </p>
            <div className="contact-actions">
              <a
                href={SITE_CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-contact-primary"
              >
                <span>Enviar feedback no LinkedIn</span>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <ul className="contact-links" role="list">
                <li>
                  <Link href="/" className="btn btn-contact-secondary">
                    <span aria-hidden="true">←</span>
                    <span>Voltar para o portfólio</span>
                  </Link>
                </li>
                <li>
                  <a
                    href="https://navio-puce.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-contact-secondary"
                  >
                    <span>Conhecer também o projeto Navio</span>
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
