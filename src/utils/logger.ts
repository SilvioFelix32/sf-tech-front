type LoggerMetadata = Record<string, unknown>;

const isDevelopment = process.env.NODE_ENV !== "production";

const serializeMetadataValue = (value: unknown): unknown => {
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: value.stack,
    };
  }
  if (Array.isArray(value)) {
    return value.map(serializeMetadataValue);
  }
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        serializeMetadataValue(entry),
      ]),
    );
  }
  return value;
};

const serializeMetadata = (
  metadata: LoggerMetadata,
): LoggerMetadata =>
  Object.fromEntries(
    Object.entries(metadata).map(([key, value]) => [
      key,
      serializeMetadataValue(value),
    ]),
  );

const log = (
  level: "info" | "warn" | "error",
  message: string,
  metadata?: LoggerMetadata,
): void => {
  if (!isDevelopment && level !== "error") return;

  const payload = metadata
    ? { message, metadata: serializeMetadata(metadata) }
    : message;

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