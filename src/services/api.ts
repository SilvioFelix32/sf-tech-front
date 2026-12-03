import axios from "axios";
import { environment } from "../config/environment";
import { logger } from "../utils/logger";

const { stage, localBaseURL, baseURL, salesBaseURL } = environment;

const normalizedStage = stage?.trim().toLowerCase();

if (!normalizedStage) {
  throw new Error("Environment stage not found (set NEXT_PUBLIC_STAGE)");
}

let resolvedBaseURL = "";

if (normalizedStage === "local") {
  if (!localBaseURL) {
    throw new Error(
      "NEXT_PUBLIC_LOCAL_URL is required when NEXT_PUBLIC_STAGE=local",
    );
  }
  resolvedBaseURL = localBaseURL;
} else {
  if (!baseURL) {
    throw new Error("NEXT_PUBLIC_BASE_URL is required for remote stage");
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

if (salesBaseURL) {
  resolvedSalesBaseURL = salesBaseURL;
} else {
  resolvedSalesBaseURL = resolvedBaseURL;
}

logger.info("ApiService.initialize() - Sales base URL resolved", {
  salesBaseURL: resolvedSalesBaseURL,
});

const salesApi = axios.create({
  baseURL: resolvedSalesBaseURL,
});

export default api;
export { salesApi };
