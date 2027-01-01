import equal from "fast-deep-equal";

export function getUpdatedValue<T>(newValue: T, originalValue: T): T | undefined {
  return equal(newValue, originalValue) ? undefined : newValue;
}
