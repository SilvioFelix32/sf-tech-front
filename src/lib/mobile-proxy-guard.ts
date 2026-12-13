const MOBILE_USER_AGENT_PATTERN =
  /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i;

export function isMobileUserAgent(userAgent: string): boolean {
  return MOBILE_USER_AGENT_PATTERN.test(userAgent);
}

export function isMobileQaBypassEnabled(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  if (env.MOBILE_QA_BYPASS === "true") return true;
  if (env.NEXT_PUBLIC_MOBILE_QA_BYPASS === "true") return true;
  return env.NEXT_PUBLIC_STAGE === "local";
}

export function shouldRedirectMobileToBlockPage(options: {
  userAgent: string;
  pathname: string;
  qaBypass: boolean;
}): boolean {
  if (options.qaBypass) return false;
  if (options.pathname.startsWith("/mobile")) return false;
  return isMobileUserAgent(options.userAgent);
}