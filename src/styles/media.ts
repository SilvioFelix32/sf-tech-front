import { css, type RuleSet } from "styled-components";
import { breakpointValues } from "./themes/breakpoints";

type CssArgs = Parameters<typeof css>;

/** Media feature strings for use as `@media ${screenFromLg} { ... }` inside styled-components. */
export const screenFromSm = `(min-width: ${breakpointValues.sm}px)`;
export const screenFromMd = `(min-width: ${breakpointValues.md}px)`;
export const screenFromLg = `(min-width: ${breakpointValues.lg}px)`;
export const screenFromXl = `(min-width: ${breakpointValues.xl}px)`;
export const screenUntilSm = `(max-width: ${breakpointValues.sm - 1}px)`;
export const screenUntilMd = `(max-width: ${breakpointValues.md - 1}px)`;
export const screenUntilLg = `(max-width: ${breakpointValues.lg - 1}px)`;
export const screenUntilXl = `(max-width: ${breakpointValues.xl - 1}px)`;

const minWidth =
  (px: number) =>
  (...args: CssArgs): RuleSet<object> =>
    css`
      @media (min-width: ${px}px) {
        ${css(...args)}
      }
    `;

const maxWidth =
  (px: number) =>
  (...args: CssArgs): RuleSet<object> =>
    css`
      @media (max-width: ${px}px) {
        ${css(...args)}
      }
    `;

export const fromSm = minWidth(breakpointValues.sm);
export const fromMd = minWidth(breakpointValues.md);
export const fromLg = minWidth(breakpointValues.lg);
export const fromXl = minWidth(breakpointValues.xl);

export const untilSm = maxWidth(breakpointValues.sm - 1);
export const untilMd = maxWidth(breakpointValues.md - 1);
export const untilLg = maxWidth(breakpointValues.lg - 1);
export const untilXl = maxWidth(breakpointValues.xl - 1);