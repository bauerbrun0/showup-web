import { isAxiosError } from "axios";

import type { Event } from "@/api/schemas/event";

import { api } from "@/api/client";
import { removeUndefined } from "@/lib/removeUndefined";

import type { EditEventValidationErrors } from "./schemas";

import { editEventResponseSchema, editEventValidationErrorSchema } from "./schemas";

export interface EditEventFields {
  title?: string;
  location?: string;
  description?: string;
  capacity?: number | null;
  start?: Date | null;
  end?: Date | null;
}

interface EditEventOptions extends EditEventFields {
  id: number;
}

export async function editEvent({ id, ...fields }: EditEventOptions): Promise<Event> {
  const body = removeUndefined(fields);
  const response = await api.patch(`/api/v1/events/${id}`, body);
  return editEventResponseSchema.parse(response.data).data;
}

export function getEditEventValidationErrors(error: unknown): EditEventValidationErrors | null {
  if (!isAxiosError(error) || error.response?.status !== 422) {
    return null;
  }

  const result = editEventValidationErrorSchema.safeParse(error.response.data);
  return result.success ? result.data.errors : null;
}
