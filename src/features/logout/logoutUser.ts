import { appAtoms } from "#/stores/app";

import { logout } from "./request";

export async function logoutUser() {
  await logout();
  appAtoms.user.set(null);
}
