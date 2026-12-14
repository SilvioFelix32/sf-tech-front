import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { backendOrigin, salesApiOrigin } from "./config/proxy-origins";
import { proxyRequestToOrigin } from "./lib/forward-api-proxy";

/**
 * Edge proxy (Next.js). Forwards /v1 and /sales-api without browser cookies
 * so Tomcat upstream is not hit with oversized Cookie headers (Cognito + cart).
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/sales-api/")) {
    const targetPath = `/api${pathname.slice("/sales-api".length)}`;
    return proxyRequestToOrigin(request, salesApiOrigin, targetPath);
  }

  if (pathname.startsWith("/v1/")) {
    return proxyRequestToOrigin(request, backendOrigin, pathname);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};