import isPropValid from "@emotion/is-prop-valid";

export const shouldNotForwardProp =
  (...blocked: string[]) =>
  (prop: string, elementToBeCreated: unknown): boolean => {
    if (blocked.includes(prop)) return false;

    if (typeof elementToBeCreated === "string") {
      return isPropValid(prop);
    }

    return true;
  };