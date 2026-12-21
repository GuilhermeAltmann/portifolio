"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { NewGitScreenshot } from "@/data/new-git";

interface NewGitGalleryProps {
  screenshots: readonly NewGitScreenshot[];
}

export function NewGitGallery({ screenshots }: NewGitGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const featured = screenshots.find((item) => item.featured) ?? screenshots[0];
  const secondary = screenshots.filter((item) => item.id !== featured.id);
  const activeShot = screenshots[activeIndex] ?? featured;

  // Progressive fallback for Safari which does not yet support <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (event: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      const onPointerDown = (event: PointerEvent) => {
        pressedOutside = isOutside(event);
      };
      const onPointerUp = (event: PointerEvent) => {
        if (pressedOutside && isOutside(event) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }
  }, []);

  const openShotById = (id: string) => {
    const idx = screenshots.findIndex((item) => item.id === id);
    setActiveIndex(idx >= 0 ? idx : 0);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const stepShot = (delta: number) => {
    setActiveIndex(
      (current) => (current + delta + screenshots.length) % screenshots.length
    );
  };

  return (
    <div className="gallery-stack">
      <figure className="shot-card shot-card-featured">
        <button
          type="button"
          className="shot-trigger"
          onClick={() => openShotById(featured.id)}
          aria-label={`Ampliar captura: ${featured.title}`}
        >
          <div className="shot-frame">
            <Image
              src={featured.src}
              alt={featured.alt}
              width={featured.width}
              height={featured.height}
              priority
              fetchPriority="high"
              sizes="(max-width: 860px) calc(100vw - 36px), 1140px"
              className="shot-img"
            />
          </div>
          <span className="shot-zoom-hint" aria-hidden="true">
            Ampliar captura ↗
          </span>
        </button>

        <figcaption className="shot-caption-row">
          <div className="shot-caption-meta">
            <span className="source-badge source-badge-accent">
              {featured.badge}
            </span>
            <h3 className="shot-title">{featured.title}</h3>
          </div>
          <p className="shot-description">{featured.caption}</p>
        </figcaption>
      </figure>

      <div className="gallery-grid">
        {secondary.map((shot) => (
          <figure key={shot.id} className="shot-card">
            <button
              type="button"
              className="shot-trigger"
              onClick={() => openShotById(shot.id)}
              aria-label={`Ampliar captura: ${shot.title}`}
            >
              <div className="shot-frame">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  sizes="(max-width: 860px) calc(100vw - 36px), 550px"
                  className="shot-img"
                />
              </div>
              <span className="shot-zoom-hint" aria-hidden="true">
                Ampliar ↗
              </span>
            </button>

            <figcaption className="shot-caption-block">
              <span className="source-badge">{shot.badge}</span>
              <h3 className="shot-title">{shot.title}</h3>
              <p className="shot-description">{shot.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-labelledby="lightbox-title"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="lightbox-header">
          <div className="lightbox-heading">
            <span className="label">{activeShot.badge}</span>
            <h1 id="lightbox-title" className="lightbox-title">
              {activeShot.title}
            </h1>
          </div>

          <form method="dialog" className="lightbox-controls">
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={() => stepShot(-1)}
              aria-label="Captura anterior"
            >
              ← Anterior
            </button>
            <span className="lightbox-counter">
              {activeIndex + 1} / {screenshots.length}
            </span>
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={() => stepShot(1)}
              aria-label="Próxima captura"
            >
              Próxima →
            </button>
            <button
              type="submit"
              className="lightbox-close-btn"
              autoFocus
            >
              Fechar
            </button>
          </form>
        </div>

        <div className="lightbox-media">
          <Image
            src={activeShot.src}
            alt={activeShot.alt}
            width={activeShot.width}
            height={activeShot.height}
            sizes="92vw"
            className="lightbox-img"
          />
        </div>

        <p className="lightbox-caption">{activeShot.caption}</p>
      </dialog>
    </div>
  );
}
