import axios from "axios";
import { environment } from "../config/environment";
import { logger } from "../utils/logger";

const { stage, localBaseURL, baseURL, salesBaseURL, useApiProxy } =
  environment;

const normalizedStage = stage?.trim().toLowerCase();

if (!normalizedStage) {
  throw new Error("Environment stage not found (set NEXT_PUBLIC_STAGE)");
}

const shouldUseApiProxy =
  useApiProxy ||
  (normalizedStage !== "local" && process.env.NODE_ENV === "development");

let resolvedBaseURL = "";

if (normalizedStage === "local") {
  if (!localBaseURL) {
    throw new Error(
      "NEXT_PUBLIC_LOCAL_URL is required when NEXT_PUBLIC_STAGE=local",
    );
  }
  resolvedBaseURL = localBaseURL;
} else if (shouldUseApiProxy) {
  resolvedBaseURL = "/v1";
} else {
  if (!baseURL) {
    throw new Error("NEXT_PUBLIC_BASE_URL is required when API proxy is off");
  }
  resolvedBaseURL = baseURL;
}

logger.info("ApiService.initialize() - Base URL resolved", {
  stage: normalizedStage,
  baseURL: resolvedBaseURL,
});

const api = axios.create({
  baseURL: resolvedBaseURL,
});

let resolvedSalesBaseURL = "";

if (normalizedStage === "local") {
  resolvedSalesBaseURL = salesBaseURL ?? resolvedBaseURL;
} else if (shouldUseApiProxy) {
  resolvedSalesBaseURL = "/sales-api";
} else {
  const remoteSalesBaseURL = salesBaseURL ?? baseURL;
  if (!remoteSalesBaseURL) {
    throw new Error(
      "NEXT_PUBLIC_SALES_API_BASE_URL or NEXT_PUBLIC_BASE_URL is required when API proxy is off",
    );
  }
  resolvedSalesBaseURL = remoteSalesBaseURL;
}

logger.info("ApiService.initialize() - Sales base URL resolved", {
  salesBaseURL: resolvedSalesBaseURL,
});

const salesApi = axios.create({
  baseURL: resolvedSalesBaseURL,
});

export default api;
export { salesApi };
