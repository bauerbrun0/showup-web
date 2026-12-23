import { isAxiosError } from "axios";

import { api } from "@/api/client";

import type { LoginValidationErrors } from "./loginValidationErrorSchema";

import { loginValidationErrorSchema } from "./loginValidationErrorSchema";

export async function login(email: string, password: string) {
  await api.post("/login", { email, password });
}

export function isWrongCredentialsError(error: unknown): boolean {
  return (
    isAxiosError(error) &&
    error.response?.status === 401 &&
    error.response.data.message === "Wrong credentials!"
  );
}

export function getLoginValidationErrors(error: unknown): LoginValidationErrors | null {
  if (!isAxiosError(error) || error.response?.status !== 422) {
    return null;
  }

  const result = loginValidationErrorSchema.safeParse(error.response.data);
  return result.success ? result.data.errors : null;
}
