import { AxiosError } from "axios";

const noRetryStatuses = new Set([401, 403, 404, 429, 503]);

export const shouldRetryFailedQuery = (
  failureCount: number,
  error: unknown,
): boolean => {
  if (failureCount >= 1) {
    return false;
  }

  if (error instanceof AxiosError) {
    const status = error.response?.status;
    if (status !== undefined && noRetryStatuses.has(status)) {
      return false;
    }
  }

  return true;
};