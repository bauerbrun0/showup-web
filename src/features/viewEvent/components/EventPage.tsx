import { useQuery } from "@tanstack/react-query";

import { isNotFoundError } from "@/api/helpers";
import { Route } from "@/routes/events.$eventId";

import { getEvent } from "../request";
import { Error } from "./Error";
import { Event } from "./Event";
import { EventNotFound } from "./EventNotFound";
import { Loader } from "./Loader";

export function EventPage() {
  const { eventId } = Route.useRouteContext();

  const {
    data: event,
    error,
    isPending,
  } = useQuery({
    queryKey: ["event", eventId],
    queryFn: () => getEvent(eventId),
  });

  return (
    <div className="mx-auto max-w-5xl">
      {isPending && <Loader />}
      {error && !isNotFoundError(error) && <Error />}
      {error && isNotFoundError(error) && <EventNotFound />}
      {event && <Event event={event} />}
    </div>
  );
}
