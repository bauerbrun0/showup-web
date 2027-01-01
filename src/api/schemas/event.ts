import { z } from "zod";

import { userSchema } from "./user";
import { stringDateCodec } from "./utils";

export const eventSchema = z
  .object({
    id: z.number(),
    title: z.string(),
    description: z.string(),
    location: z.string(),
    start: stringDateCodec,
    end: stringDateCodec,
    capacity: z.number().nullable(),
    created_at: stringDateCodec,
    updated_at: stringDateCodec,
    user: userSchema,
  })
  .transform((event) => ({
    id: event.id,
    title: event.title,
    description: event.description,
    location: event.location,
    start: event.start,
    end: event.end,
    capacity: event.capacity,
    createdAt: event.created_at,
    updatedAt: event.updated_at,
    user: event.user,
  }));

export type Event = z.infer<typeof eventSchema>;
