import { z } from "zod";

import { eventSchema } from "@/api/schemas/event";
import { wrapResponseSchema } from "@/api/schemas/utils";

export const editEventResponseSchema = wrapResponseSchema(eventSchema);

export const editEventValidationErrorSchema = z.object({
  errors: z.object({
    title: z
      .array(z.enum(["title_required", "title_string", "title_min_3", "title_max_100"]))
      .optional(),
    description: z
      .array(
        z.enum([
          "description_required",
          "description_string",
          "description_min_10",
          "description_max_5000",
        ]),
      )
      .optional(),
    location: z
      .array(z.enum(["location_required", "location_string", "location_min_2", "location_max_255"]))
      .optional(),
    capacity: z.array(z.enum(["capacity_integer", "capacity_min_1"])).optional(),
    start: z.array(z.enum(["start_required", "start_date"])).optional(),
    end: z.array(z.enum(["end_required", "end_date", "end_after_or_equal"])).optional(),
    body: z.array(z.enum(["body_at_least_one_field"])).optional(),
  }),
});

export type EditEventValidationErrors = z.infer<typeof editEventValidationErrorSchema>["errors"];
