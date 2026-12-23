import { api } from "./client";

export async function getHealth() {
  await api.get("/api/health");
}

export async function getCsrfCookie() {
  await api.get("/sanctum/csrf-cookie");
}
