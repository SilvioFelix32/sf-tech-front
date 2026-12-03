import Cookies from "js-cookie";

type CookieAttributes = NonNullable<Parameters<typeof Cookies.set>[2]>;
import { logger } from "../utils/logger";

export const setCookie = <T>(
  key: string,
  value: T,
  options?: CookieAttributes
): void => {
  if (typeof window !== "undefined") {
    try {
      const cookieValue =
        typeof value === "string" ? value : JSON.stringify(value);
      Cookies.set(key, cookieValue, options);
    } catch (error) {
      logger.error("CookieService.setCookie() - Failed to set cookie", {
        key,
        error,
      });
    }
  }
};

export const getCookie = (name: string) => {
  if (typeof window !== "undefined") {
    try {
      return Cookies.get(name);
    } catch (error) {
      logger.error("CookieService.getCookie() - Failed to get cookie", {
        name,
        error,
      });
      return null;
    }
  }
  return null;
};

export const removeCookie = (name: string, options?: CookieAttributes) => {
  if (typeof window !== "undefined") {
    try {
      Cookies.remove(name, options);
    } catch (error) {
      logger.error("CookieService.removeCookie() - Failed to remove cookie", {
        name,
        error,
      });
    }
  }
};
