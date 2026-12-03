type LoggerMetadata = Record<string, unknown>;

const isDevelopment = process.env.NODE_ENV !== "production";

const log = (
  level: "info" | "warn" | "error",
  message: string,
  metadata?: LoggerMetadata,
): void => {
  if (!isDevelopment && level !== "error") return;

  const payload = metadata ? { message, metadata } : message;

  if (level === "error") {
    console.error(payload);
    return;
  }

  if (level === "warn") {
    console.warn(payload);
    return;
  }

  console.info(payload);
};

export const logger = {
  info: (message: string, metadata?: LoggerMetadata) =>
    log("info", message, metadata),
  warn: (message: string, metadata?: LoggerMetadata) =>
    log("warn", message, metadata),
  error: (message: string, metadata?: LoggerMetadata) =>
    log("error", message, metadata),
};
