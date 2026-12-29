import axios from "axios";
import Cookies from "js-cookie";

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
