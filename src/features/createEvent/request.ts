import { isAxiosError } from "axios";

import type { Event } from "@/api/schemas/event";

import { api } from "@/api/client";

import type { CreateEventValidationErrors } from "./schemas";

import { createEventResponseSchema, createEventValidationErrorSchema } from "./schemas";

export interface CreateEventOptions {
  title: string;
  location: string;
  description: string;
  capacity: number | null;
  start: Date | null;
  end: Date | null;
}

export async function createEvent(opts: CreateEventOptions): Promise<Event> {
  const response = await api.post("/api/v1/events", opts);
  return createEventResponseSchema.parse(response.data).data;
}

export function getCreateEventValidationErrors(error: unknown): CreateEventValidationErrors | null {
  if (!isAxiosError(error) || error.response?.status !== 422) {
    return null;
  }

  const result = createEventValidationErrorSchema.safeParse(error.response.data);
  return result.success ? result.data.errors : null;
}
