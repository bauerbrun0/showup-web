import { isAxiosError } from "axios";

import type { Event } from "@/api/schemas/event";

import { api } from "@/api/client";

import type { CreateEventValidationErrors } from "./validationErrorSchema";

import { createEventResponseSchema } from "./responseSchema";
import { createEventValidationErrorSchema } from "./validationErrorSchema";

interface CreateEventOptions {
  title: string;
  location: string;
  description: string;
  capacity: number | undefined;
  start: Date | undefined;
  end: Date | undefined;
}

export async function createEvent({
  title,
  location,
  description,
  capacity,
  start,
  end,
}: CreateEventOptions): Promise<Event> {
  const response = await api.post("/api/v1/events", {
    title,
    location,
    description,
    capacity: capacity ? capacity : null,
    start: start ?? null,
    end: end ?? null,
  });
  const result = createEventResponseSchema.parse(response.data);
  return result.data;
}

export function getCreateEventValidationErrors(error: unknown): CreateEventValidationErrors | null {
  if (!isAxiosError(error) || error.response?.status !== 422) {
    return null;
  }

  const result = createEventValidationErrorSchema.safeParse(error.response.data);
  return result.success ? result.data.errors : null;
}
