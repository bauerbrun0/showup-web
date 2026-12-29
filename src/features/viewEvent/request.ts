import type { Event } from "@/api/schemas/event";

import { api } from "@/api/client";

import { eventResponseSchema } from "./responseSchema";

export async function getEvent(id: number): Promise<Event> {
  const res = await api.get(`/api/v1/events/${id}`);
  const { data } = eventResponseSchema.parse(res.data);
  return data;
}
