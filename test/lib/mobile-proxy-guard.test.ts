import { describe, expect, it } from "vitest";
import {
  isMobileQaBypassEnabled,
  isMobileUserAgent,
  shouldRedirectMobileToBlockPage,
} from "../../src/lib/mobile-proxy-guard";

describe("mobile-proxy-guard", () => {
  it("detects common mobile user agents", () => {
    expect(isMobileUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)")).toBe(
      true,
    );
    expect(isMobileUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe(false);
  });

  it("enables QA bypass with explicit flags or local stage", () => {
    expect(
      isMobileQaBypassEnabled({
        MOBILE_QA_BYPASS: "true",
      } as NodeJS.ProcessEnv),
    ).toBe(true);
    expect(
      isMobileQaBypassEnabled({
        NEXT_PUBLIC_MOBILE_QA_BYPASS: "true",
      } as NodeJS.ProcessEnv),
    ).toBe(true);
    expect(
      isMobileQaBypassEnabled({
        NEXT_PUBLIC_STAGE: "local",
      } as NodeJS.ProcessEnv),
    ).toBe(true);
    expect(
      isMobileQaBypassEnabled({
        NEXT_PUBLIC_STAGE: "production",
      } as NodeJS.ProcessEnv),
    ).toBe(false);
  });

  it("redirects mobile traffic unless QA bypass or already on /mobile", () => {
    const iphone =
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15";

    expect(
      shouldRedirectMobileToBlockPage({
        userAgent: iphone,
        pathname: "/",
        qaBypass: false,
      }),
    ).toBe(true);

    expect(
      shouldRedirectMobileToBlockPage({
        userAgent: iphone,
        pathname: "/mobile",
        qaBypass: false,
      }),
    ).toBe(false);

    expect(
      shouldRedirectMobileToBlockPage({
        userAgent: iphone,
        pathname: "/account",
        qaBypass: true,
      }),
    ).toBe(false);
  });
});