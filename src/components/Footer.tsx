import { SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="footer-brand">
          <strong>{SITE_CONFIG.name}</strong>
          <span className="footer-sep" aria-hidden="true">
            ·
          </span>
          <span>
            {SITE_CONFIG.locationCity}, {SITE_CONFIG.locationCountry}
          </span>
        </p>

        <a href="#topo" className="footer-top-link">
          <span>Voltar ao início</span>
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
