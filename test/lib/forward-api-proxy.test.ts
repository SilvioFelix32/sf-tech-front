import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { pickForwardRequestHeaders } from "../../src/lib/forward-api-proxy";

describe("pickForwardRequestHeaders", () => {
  it("forwards API headers and omits cookies", () => {
    const request = new NextRequest("http://localhost:3000/sales-api/sales", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        company_id: "company-1",
        user_id: "user-1",
        authorization: "Bearer token",
        cookie: "shop-cart=[]; nextauth.token=abc",
      },
    });

    const headers = pickForwardRequestHeaders(request);

    expect(headers.get("content-type")).toBe("application/json");
    expect(headers.get("company_id")).toBe("company-1");
    expect(headers.get("user_id")).toBe("user-1");
    expect(headers.get("authorization")).toBe("Bearer token");
    expect(headers.get("cookie")).toBeNull();
  });
});