import { router } from "@/router";
import { appAtoms } from "@/stores/app";

import { logout } from "./request";

const PROTECTED_ROUTES = ["/profile", "/bookings"];

export async function logoutUser() {
  await logout();

  if (PROTECTED_ROUTES.includes(router.state.location.pathname)) {
    await router.navigate({ to: "/" });
  }

  appAtoms.user.set(null);
}
