import axios from "axios";
import { environment } from "../config/environment";
import { logger } from "../utils/logger";

const { stage, localBaseURL, baseURL, salesBaseURL } = environment;

if (!stage) {
  throw new Error("Environment stage not found");
}

let resolvedBaseURL = "";

if (stage === "dev") {
  resolvedBaseURL = localBaseURL;
} else {
  resolvedBaseURL = baseURL;
}

logger.info("ApiService.initialize() - Base URL resolved", {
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
