import { describe, expect, it } from "vitest";
import { shouldNotForwardProp } from "../../src/styles/shouldNotForwardProp";

describe("shouldNotForwardProp", () => {
  const filter = shouldNotForwardProp("fullWidth", "align");

  it("blocks listed custom props on DOM elements", () => {
    expect(filter("fullWidth", "div")).toBe(false);
    expect(filter("align", "motion.div")).toBe(false);
  });

  it("allows valid DOM attributes", () => {
    expect(filter("className", "div")).toBe(true);
    expect(filter("onClick", "button")).toBe(true);
  });

  it("forwards non-blocked props to custom components", () => {
    const Custom = () => null;
    expect(filter("aria-label", Custom)).toBe(true);
  });
});