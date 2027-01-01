import { t } from "@lingui/core/macro";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "sonner";

import { queryClient } from "@/providers/AppProviders";
import { PROTECTED_ROUTES, router } from "@/router";
import { appAtoms } from "@/stores/app";

import { isUnauthenticatedError } from "./helpers";
import { getCsrfCookie } from "./requests";

export const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL,
  timeout: 5000,
  withCredentials: true,
  withXSRFToken: true,
});

api.interceptors.request.use(async (config) => {
  const { method } = config;

  // Laravel also requires a CSRF token for QUERY requests, even though they are read-only.
  if (
    (method === "post" ||
      method === "put" ||
      method === "patch" ||
      method === "delete" ||
      method === "query") &&
    !Cookies.get("XSRF-TOKEN")
  ) {
    await getCsrfCookie();
  }

  return config;
});

let handlingUnauthenticated = false;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (!isUnauthenticatedError(error)) {
      return Promise.reject(error);
    }

    const user = appAtoms.user.get();
    if (handlingUnauthenticated || !user) {
      return Promise.reject(error);
    }

    handlingUnauthenticated = true;

    appAtoms.user.set(null);
    toast.error(t`Your session has expired. Please log in again.`);

    if (PROTECTED_ROUTES.includes(router.state.location.pathname)) {
      await router.navigate({ to: "/" });
    }

    await queryClient.invalidateQueries({ queryKey: ["events"] });
    await queryClient.invalidateQueries({ queryKey: ["event"] });

    handlingUnauthenticated = false;
    return Promise.reject(error);
  },
);
