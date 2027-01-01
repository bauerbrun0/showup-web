import { createFileRoute, notFound } from "@tanstack/react-router";
import z from "zod";

import { EventPage } from "@/features/viewEvent/components/EventPage";

export const Route = createFileRoute("/events/$eventId")({
  component: EventPage,
  beforeLoad: ({ params }) => {
    const { data: eventId, success } = z.coerce
      .number()
      .int()
      .positive()
      .min(1)
      .safeParse(params.eventId);

    if (!success) {
      throw notFound();
    }

    return {
      eventId,
    };
  },
});
