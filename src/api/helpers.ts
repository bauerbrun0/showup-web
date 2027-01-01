import { isAxiosError } from "axios";

export function isUnauthorizedError(error: unknown): boolean {
  return isAxiosError(error) && error.response?.status === 401;
}

export function isUnauthenticatedError(error: unknown): boolean {
  return (
    isAxiosError(error) &&
    error.response?.status === 401 &&
    error.response.data.message === "Unauthenticated."
  );
}

export function isNotFoundError(error: unknown): boolean {
  return isAxiosError(error) && error.response?.status === 404;
}

export function isClientError(error: unknown): boolean {
  if (
    isAxiosError(error) &&
    error.response?.status &&
    error.response.status >= 400 &&
    error.response.status < 500
  ) {
    return true;
  }
  return false;
}
