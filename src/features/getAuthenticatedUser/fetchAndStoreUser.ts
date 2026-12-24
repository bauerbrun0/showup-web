import type { User } from "@/api/schemas/user";

import { appAtoms } from "@/stores/app";

import { getAuthenticatedUser } from "./request";

export async function fetchAndStoreAuthenticatedUser(): Promise<User> {
  const user = await getAuthenticatedUser();
  appAtoms.user.set(user);
  return user;
}
