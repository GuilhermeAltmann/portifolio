"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "@/data/portfolio";

const PROJECT_NAV_ITEMS = [
  { label: "Visão geral", href: "#visao-geral" },
  { label: "Para agentes de IA", href: "#agentes-ia" },
  { label: "Prints", href: "#prints" },
  { label: "Downloads", href: "#downloads" },
  { label: "Arquitetura", href: "#arquitetura" },
] as const;

export function ProjectHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (
      typeof HTMLElement !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      void import("@oddbird/popover-polyfill");
    }

    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastCollapsedWidth = 0;
    let rafId = 0;

    const updateLayout = (forceMeasure = false) => {
      const wasWide = header.classList.contains("is-wide");
      if (!wasWide && !forceMeasure && header.clientWidth <= lastCollapsedWidth) {
        return;
      }

      const wasOpen = !wasWide && menu.matches(":popover-open");
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

      if (fitsInline) {
        lastCollapsedWidth = 0;
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        lastCollapsedWidth = header.clientWidth;
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // Ignore while polyfill initializes
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    updateLayout(true);

    const observer = new ResizeObserver(() => {
      updateLayout(false);
    });
    observer.observe(header);
    observer.observe(menu);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = () => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (
      header &&
      menu &&
      !header.classList.contains("is-wide") &&
      typeof menu.hidePopover === "function"
    ) {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if already closed
      }
    }
  };

  return (
    <header ref={headerRef} id="topo" className="site-header">
      <a href="#conteudo-principal" className="skip-link">
        Ir para o conteúdo principal
      </a>

      <div ref={innerRef} className="shell header-inner">
        <div className="project-header-brand">
          <Link
            href="/"
            className="brand"
            aria-label={`${SITE_CONFIG.name} — voltar ao portfólio`}
          >
            {SITE_CONFIG.brandMark}
            <span className="dot" aria-hidden="true">
              .
            </span>
          </Link>
          <span className="brand-divider" aria-hidden="true">
            /
          </span>
          <span className="brand-context">New Git</span>
        </div>

        <nav className="site-nav" aria-label="Navegação do projeto New Git">
          <button
            type="button"
            className="menu-button"
            popoverTarget="project-menu"
            popoverTargetAction="toggle"
            aria-controls="project-menu"
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M2.5 4.75h13M2.5 9h13M2.5 13.25h13"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="project-menu"
            className="site-menu"
            {...({ popover: "auto" } as Record<string, string>)}
          >
            {PROJECT_NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={handleLinkClick}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/#projetos"
                className="nav-back-link"
                onClick={handleLinkClick}
              >
                ← Portfólio
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
