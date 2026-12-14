import { up } from "up-fetch";

export const upfetch = up(fetch, () => ({
  baseUrl: import.meta.env.VITE_BASE_API_URL,
}));
