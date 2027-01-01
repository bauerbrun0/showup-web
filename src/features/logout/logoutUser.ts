import { router } from "@/router";
import { PROTECTED_ROUTES } from "@/router";
import { appAtoms } from "@/stores/app";

import { logout } from "./request";

export async function logoutUser() {
  await logout();

  if (PROTECTED_ROUTES.includes(router.state.location.pathname)) {
    await router.navigate({ to: "/" });
  }

  appAtoms.user.set(null);
}
