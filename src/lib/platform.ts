export type PlatformId =
  | "macos-arm64"
  | "macos-x86_64"
  | "linux-x86_64"
  | "windows-x86_64";

export interface PlatformDetectionInput {
  userAgent: string;
  platform?: string;
  architecture?: string;
}

export function detectVisitorPlatform(
  input: PlatformDetectionInput
): PlatformId | null {
  const ua = input.userAgent.toLowerCase();
  const plat = (input.platform ?? "").toLowerCase();
  const arch = (input.architecture ?? "").toLowerCase();

  // Ignore mobile/tablet agents so desktop builds aren't falsely recommended
  if (/iphone|ipad|ipod|android/.test(ua)) {
    return null;
  }

  if (plat.includes("win") || ua.includes("windows")) {
    return "windows-x86_64";
  }

  if (plat.includes("mac") || ua.includes("macintosh") || ua.includes("mac os x")) {
    if (arch.includes("x86") || arch.includes("intel")) {
      return "macos-x86_64";
    }
    // Modern Macs default to Apple Silicon unless Intel architecture is explicitly reported
    return "macos-arm64";
  }

  if (plat.includes("linux") || ua.includes("linux")) {
    return "linux-x86_64";
  }

  return null;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1).replace(".", ",")} MB`;
}
