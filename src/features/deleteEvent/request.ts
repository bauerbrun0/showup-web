import { api } from "@/api/client";

export async function deleteEvent(id: number) {
  await api.delete(`/api/v1/events/${id}`);
}
