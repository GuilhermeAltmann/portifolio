import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { detectVisitorPlatform, formatFileSize } from "./platform.ts";

describe("platform helpers", () => {
  it("detects macOS Apple Silicon by default on macOS user agents", () => {
    const result = detectVisitorPlatform({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      platform: "macOS",
      architecture: "arm",
    });
    assert.equal(result, "macos-arm64");
  });

  it("detects macOS Intel when x86 architecture is explicitly provided", () => {
    const result = detectVisitorPlatform({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      platform: "macOS",
      architecture: "x86",
    });
    assert.equal(result, "macos-x86_64");
  });

  it("detects Windows and Linux desktop browsers", () => {
    assert.equal(
      detectVisitorPlatform({
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      }),
      "windows-x86_64"
    );
    assert.equal(
      detectVisitorPlatform({
        userAgent: "Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/135.0",
      }),
      "linux-x86_64"
    );
  });

  it("returns null on mobile devices", () => {
    assert.equal(
      detectVisitorPlatform({
        userAgent:
          "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15",
      }),
      null
    );
    assert.equal(
      detectVisitorPlatform({
        userAgent:
          "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Mobile",
      }),
      null
    );
  });

  it("formats byte sizes cleanly in pt-BR", () => {
    assert.equal(formatFileSize(496), "496 B");
    assert.equal(formatFileSize(7_343_320), "7,0 MB");
    assert.equal(formatFileSize(9_716_772), "9,3 MB");
  });
});
