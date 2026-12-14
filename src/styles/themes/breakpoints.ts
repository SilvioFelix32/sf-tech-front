export const breakpointValues = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

export const breakpoints = {
  sm: `${breakpointValues.sm}px`,
  md: `${breakpointValues.md}px`,
  lg: `${breakpointValues.lg}px`,
  xl: `${breakpointValues.xl}px`,
} as const;

export const touchTargetMinPx = 44;