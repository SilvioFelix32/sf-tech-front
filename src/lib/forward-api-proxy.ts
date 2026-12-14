import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { FORWARD_API_REQUEST_HEADERS } from "../config/proxy-origins";

const RESPONSE_HEADERS_TO_SKIP = new Set([
  "connection",
  "keep-alive",
  "transfer-encoding",
]);

export const pickForwardRequestHeaders = (request: NextRequest): Headers => {
  const headers = new Headers();

  for (const name of FORWARD_API_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }

  return headers;
};

const filterResponseHeaders = (upstream: Headers): Headers => {
  const headers = new Headers();

  upstream.forEach((value, key) => {
    if (!RESPONSE_HEADERS_TO_SKIP.has(key.toLowerCase())) {
      headers.set(key, value);
    }
  });

  return headers;
};

export async function proxyRequestToOrigin(
  request: NextRequest,
  origin: string,
  targetPathname: string,
): Promise<NextResponse> {
  const url = new URL(`${targetPathname}${request.nextUrl.search}`, origin);
  const method = request.method.toUpperCase();
  const hasBody = method !== "GET" && method !== "HEAD";
  const body = hasBody ? await request.arrayBuffer() : undefined;

  const upstream = await fetch(url, {
    method,
    headers: pickForwardRequestHeaders(request),
    body,
    cache: "no-store",
  });

  return new NextResponse(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: filterResponseHeaders(upstream.headers),
  });
};