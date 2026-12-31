import { isAxiosError } from "axios";

import type { Event } from "@/api/schemas/event";

import { api } from "@/api/client";

import type { EditEventValidationErrors } from "./validationErrorSchema";

import { editEventResponseSchema } from "./responseSchema";
import { editEventValidationErrorSchema } from "./validationErrorSchema";

interface EditEventOptions {
  id: number;
  title?: string;
  location?: string;
  description?: string;
  capacity?: number | null;
  start?: Date | null;
  end?: Date | null;
}

export async function editEvent(opts: EditEventOptions): Promise<Event> {
  const body: {
    title?: string;
    location?: string;
    description?: string;
    capacity?: number | null;
    start?: Date | null;
    end?: Date | null;
  } = {};

  if (opts.title !== undefined) body.title = opts.title;
  if (opts.location !== undefined) body.location = opts.location;
  if (opts.description !== undefined) body.description = opts.description;
  if (opts.capacity !== undefined) body.capacity = opts.capacity;
  if (opts.start !== undefined) body.start = opts.start;
  if (opts.end !== undefined) body.end = opts.end;

  const response = await api.patch(`/api/v1/events/${opts.id}`, body);
  const result = editEventResponseSchema.parse(response.data);
  return result.data;
}

export function getEditEventValidationErrors(error: unknown): EditEventValidationErrors | null {
  if (!isAxiosError(error) || error.response?.status !== 422) {
    return null;
  }

  const result = editEventValidationErrorSchema.safeParse(error.response.data);
  return result.success ? result.data.errors : null;
}
