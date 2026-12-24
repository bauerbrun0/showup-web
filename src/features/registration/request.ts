import { isAxiosError } from "axios";

import type { User } from "@/api/schemas/user";

import { api } from "@/api/client";

import {
  registrationValidationErrorSchema,
  type RegistrationValidationErrors,
} from "./registrationValidationErrorSchema";
import { registrationResponseSchema } from "./responseSchema";

type RegisterParams = {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  passwordConfirmation: string;
};

export async function register({
  email,
  firstName,
  lastName,
  password,
  passwordConfirmation,
}: RegisterParams): Promise<User> {
  const res = await api.post("/api/v1/register", {
    email,
    first_name: firstName,
    last_name: lastName,
    password,
    password_confirmation: passwordConfirmation,
  });
  const { data } = registrationResponseSchema.parse(res.data);
  return data;
}

export function getRegistrationValidationErrors(
  error: unknown,
): RegistrationValidationErrors | null {
  if (!isAxiosError(error) || error.response?.status !== 422) {
    return null;
  }

  const result = registrationValidationErrorSchema.safeParse(error.response.data);
  return result.success ? result.data.errors : null;
}
