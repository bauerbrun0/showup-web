import type { z } from "zod";

import { eventSchema } from "@/api/schemas/event";
import { wrapPaginatedResponseSchema } from "@/api/schemas/utils";

export const queryEventsResponseSchema = wrapPaginatedResponseSchema(eventSchema);

export type QueryEventsResponse = z.infer<typeof queryEventsResponseSchema>;
