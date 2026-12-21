"use client";

import { useEffect, useState } from "react";
import {
  NEW_GIT_DATA,
  type NewGitDownloadItem,
} from "@/data/new-git";
import {
  detectVisitorPlatform,
  formatFileSize,
  type PlatformId,
} from "@/lib/platform";

interface NavigatorUAData {
  platform?: string;
  getHighEntropyValues?: (
    hints: string[]
  ) => Promise<{ architecture?: string; platform?: string }>;
}

const copyTimers = new WeakMap<HTMLButtonElement, number>();
let lastAnnouncement = "";

function reportCopyStatus(button: HTMLButtonElement, ok: boolean) {
  const tip = button.nextElementSibling;
  if (!(tip instanceof HTMLElement)) return;

  const existingTimer = copyTimers.get(button);
  if (existingTimer) window.clearTimeout(existingTimer);

  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");

  let message = ok ? "Copiado" : "Falha ao copiar";
  if (message === lastAnnouncement) {
    message += "\u00A0";
  }
  lastAnnouncement = message;

  tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");
  requestAnimationFrame(() => {
    tip.textContent = message;
  });

  const timer = window.setTimeout(() => {
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    tip.textContent = "";
  }, 2000);
  copyTimers.set(button, timer);
}

async function copyFromTarget(button: HTMLButtonElement, target: HTMLElement) {
  const text = target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    reportCopyStatus(button, true);
  } catch {
    reportCopyStatus(button, false);
  }
}

export function NewGitDownloads() {
  const [detectedPlatform, setDetectedPlatform] = useState<PlatformId | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    const nav = navigator as Navigator & { userAgentData?: NavigatorUAData };

    const resolvePlatform = async () => {
      let architecture: string | undefined;
      let platform = nav.userAgentData?.platform ?? navigator.platform;

      if (typeof nav.userAgentData?.getHighEntropyValues === "function") {
        try {
          const entropy = await nav.userAgentData.getHighEntropyValues([
            "architecture",
            "platform",
          ]);
          architecture = entropy.architecture;
          platform = entropy.platform ?? platform;
        } catch {
          // Fall back to userAgent string
        }
      }

      if (!cancelled) {
        setDetectedPlatform(
          detectVisitorPlatform({
            userAgent: navigator.userAgent,
            platform,
            architecture,
          })
        );
      }
    };

    void resolvePlatform();
    return () => {
      cancelled = true;
    };
  }, []);

  // Invoker Commands (--copy) with CommandEvent fallback per Modern Web Guidance
  useEffect(() => {
    if ("CommandEvent" in window) {
      const onCommand = (event: Event) => {
        const cmdEvent = event as Event & {
          command?: string;
          source?: Element | null;
        };
        if (
          cmdEvent.command === "--copy" &&
          cmdEvent.source instanceof HTMLButtonElement &&
          cmdEvent.target instanceof HTMLElement
        ) {
          void copyFromTarget(cmdEvent.source, cmdEvent.target);
        }
      };
      document.addEventListener("command", onCommand, true);
      return () => document.removeEventListener("command", onCommand, true);
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLButtonElement>(
        'button[command="--copy"]'
      );
      if (!button) return;
      const targetId = button.getAttribute("commandfor");
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        void copyFromTarget(button, target);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const recommended: NewGitDownloadItem | undefined = detectedPlatform
    ? NEW_GIT_DATA.downloads.find((item) => item.id === detectedPlatform)
    : undefined;

  return (
    <div className="downloads-shell">
      {recommended ? (
        <div className="download-recommended-banner">
          <div className="download-recommended-info">
            <span className="source-badge source-badge-accent">
              Recomendado para seu sistema
            </span>
            <h3 className="download-recommended-title">
              {recommended.osLabel} · {recommended.format} (
              {formatFileSize(recommended.bytes)})
            </h3>
            <p className="download-recommended-meta">
              {recommended.filename} · {recommended.notes}
            </p>
          </div>
          <a
            href={recommended.downloadUrl}
            download={recommended.filename}
            className="btn btn-primary"
          >
            <span>Baixar {NEW_GIT_DATA.version}</span>
            <span className="arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      ) : null}

      <div className="downloads-grid">
        {NEW_GIT_DATA.downloads.map((item) => {
          const isRecommended = detectedPlatform === item.id;
          const shaId = `sha-${item.id}`;

          return (
            <article
              key={item.id}
              className={`download-card ${isRecommended ? "download-card-highlighted" : ""}`}
            >
              <div className="download-card-head">
                <div>
                  <p className="label">{item.archLabel}</p>
                  <h3 className="download-card-title">{item.osLabel}</h3>
                </div>
                <span className="source-badge">
                  {item.format} · {formatFileSize(item.bytes)}
                </span>
              </div>

              <p className="download-card-notes">{item.notes}</p>

              <div className="download-card-actions">
                <a
                  href={item.downloadUrl}
                  download={item.filename}
                  className={`btn ${isRecommended ? "btn-primary" : "btn-secondary"}`}
                >
                  <span>Baixar {item.format}</span>
                  <span className="arrow" aria-hidden="true">
                    ↓
                  </span>
                </a>

                {item.secondaryArtifact ? (
                  <a
                    href={item.secondaryArtifact.downloadUrl}
                    download={item.secondaryArtifact.filename}
                    className="inline-external-link download-alt-link"
                  >
                    <span>
                      {item.secondaryArtifact.label} (
                      {formatFileSize(item.secondaryArtifact.bytes)})
                    </span>
                    <span className="arrow" aria-hidden="true">
                      ↓
                    </span>
                  </a>
                ) : null}
              </div>

              <div className="checksum-row">
                <div className="checksum-value">
                  <span className="checksum-label">SHA-256</span>
                  <code id={shaId} className="checksum-code">
                    {item.sha256}
                  </code>
                </div>
                <span className="copy-control">
                  <button
                    type="button"
                    className="copy-button"
                    aria-label={`Copiar SHA-256 de ${item.filename}`}
                    {...({
                      command: "--copy",
                      commandfor: shaId,
                    } as Record<string, string>)}
                  >
                    <svg
                      className="copy-icon copy-icon-default"
                      aria-hidden="true"
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <rect
                        x="5.5"
                        y="5.5"
                        width="8"
                        height="8"
                        rx="1.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                      <path
                        d="M10.5 5.5V3.75A1.25 1.25 0 0 0 9.25 2.5h-5.5A1.25 1.25 0 0 0 2.5 3.75v5.5a1.25 1.25 0 0 0 1.25 1.25H5.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                    </svg>
                    <svg
                      className="copy-icon copy-icon-check"
                      aria-hidden="true"
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M3.25 8.5 6.5 11.75 12.75 4.75"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Copiar</span>
                  </button>
                  <span className="copy-tip" role="status" />
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="install-notes-box">
        <div className="install-notes-copy">
          <p className="label">Nota de instalação · macOS Gatekeeper</p>
          <p className="install-notes-text">
            Por ser uma build independente da versão{" "}
            <strong>{NEW_GIT_DATA.version}</strong> ainda sem notarização da
            Apple, caso o macOS informe que o aplicativo não pôde ser verificado
            após arrastá-lo para <code>/Applications</code>, remova o atributo
            de quarentena com o comando abaixo:
          </p>
          <div className="command-snippet">
            <pre role="region" aria-label="Comando para liberar o New Git no macOS" tabIndex={0}>
              <code id="macos-gatekeeper-cmd">
                {NEW_GIT_DATA.macosGatekeeperCommand}
              </code>
            </pre>
            <span className="copy-control">
              <button
                type="button"
                className="copy-button"
                aria-label="Copiar comando de instalação no macOS"
                {...({
                  command: "--copy",
                  commandfor: "macos-gatekeeper-cmd",
                } as Record<string, string>)}
              >
                <svg
                  className="copy-icon copy-icon-default"
                  aria-hidden="true"
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <rect
                    x="5.5"
                    y="5.5"
                    width="8"
                    height="8"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M10.5 5.5V3.75A1.25 1.25 0 0 0 9.25 2.5h-5.5A1.25 1.25 0 0 0 2.5 3.75v5.5a1.25 1.25 0 0 0 1.25 1.25H5.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
                <svg
                  className="copy-icon copy-icon-check"
                  aria-hidden="true"
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M3.25 8.5 6.5 11.75 12.75 4.75"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Copiar</span>
              </button>
              <span className="copy-tip" role="status" />
            </span>
          </div>
        </div>

        <div className="install-notes-footer">
          <a
            href={NEW_GIT_DATA.checksumsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-external-link"
          >
            <span>Baixar arquivo SHA256SUMS.txt completo</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
