import axios from "axios";
import { environment } from "../config/environment";
import { logger } from "../utils/logger";

const { stage, localBaseURL, salesBaseURL } = environment;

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
  resolvedBaseURL = "/v1";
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
} else {
  resolvedSalesBaseURL = "/sales-api";
}

logger.info("ApiService.initialize() - Sales base URL resolved", {
  salesBaseURL: resolvedSalesBaseURL,
});

const salesApi = axios.create({
  baseURL: resolvedSalesBaseURL,
});

export default api;
export { salesApi };
