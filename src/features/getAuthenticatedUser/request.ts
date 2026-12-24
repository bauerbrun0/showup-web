import type { User } from "@/api/schemas/user";

import { api } from "@/api/client";

import { getAuthenticatedUserResponseSchema } from "./responseSchema";

export async function getAuthenticatedUser(): Promise<User> {
  const res = await api.get("/api/v1/users/me");
  const { data } = getAuthenticatedUserResponseSchema.parse(res.data);
  return data;
}
