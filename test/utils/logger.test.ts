import { afterEach, describe, expect, it, vi } from "vitest";
import { logger } from "../../src/utils/logger";

describe("logger", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("serializes Error instances in metadata", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const err = new Error("refresh failed");

    logger.error("AuthService.refreshSession() - Failed", { error: err });

    expect(spy).toHaveBeenCalledOnce();
    const payload = spy.mock.calls[0][0] as {
      message: string;
      metadata: { error: { message: string; name: string } };
    };
    expect(payload.message).toContain("Failed");
    expect(payload.metadata.error.message).toBe("refresh failed");
    expect(payload.metadata.error.name).toBe("Error");
  });
});