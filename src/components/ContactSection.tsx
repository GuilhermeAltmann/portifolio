import { CONTACT_DATA } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id={CONTACT_DATA.id} className="contact-band">
      <div className="shell contact-inner">
        <p className="label contact-eyebrow">{CONTACT_DATA.eyebrow}</p>
        <h2 className="contact-title">{CONTACT_DATA.heading}</h2>
        <p className="contact-description">{CONTACT_DATA.description}</p>

        <div className="contact-actions">
          <a
            href={CONTACT_DATA.primaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-contact-primary"
          >
            <span>{CONTACT_DATA.primaryCta.label}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>

          <ul className="contact-links" role="list" aria-label="Outras redes">
            {CONTACT_DATA.secondaryLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-contact-secondary"
                >
                  <span>{link.label}</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
