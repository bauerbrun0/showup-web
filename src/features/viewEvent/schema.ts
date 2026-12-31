import { eventSchema } from "@/api/schemas/event";
import { wrapResponseSchema } from "@/api/schemas/utils";

export const eventResponseSchema = wrapResponseSchema(eventSchema);
