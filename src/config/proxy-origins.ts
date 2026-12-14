export const backendOrigin =
  process.env.BACKEND_ORIGIN ?? "https://sf-tech-back.onrender.com";

export const salesApiOrigin =
  process.env.SALES_API_ORIGIN ?? "https://sf-tech-sales-api.onrender.com";

export const FORWARD_API_REQUEST_HEADERS = [
  "accept",
  "content-type",
  "authorization",
  "company_id",
  "user_id",
] as const;