import { Trans } from "@lingui/react/macro";
import { Link } from "@tanstack/react-router";
import { ArrowUpRightIcon, CalendarIcon, ClockIcon, MapPinIcon, UsersIcon } from "lucide-react";

import type { Event } from "@/api/schemas/event";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useDateFormatters } from "@/hooks/use-dateformatters";

interface Props {
  event: Event;
}

export function EventCard({ event }: Props) {
  const { dateFormatter, dateTimeFormatter, timeFormatter } = useDateFormatters();

  const attending = event.capacity
    ? Math.floor(Math.random() * (event.capacity - 1))
    : Math.floor(Math.random() * 99);

  const userReservation = 0;

  const onSameDay =
    event.start.getFullYear() === event.end.getFullYear() &&
    event.start.getMonth() === event.end.getMonth() &&
    event.start.getDate() === event.end.getDate();

  const pastEvent = new Date() > event.start;

  return (
    <Link to="/events/$eventId" params={{ eventId: String(event.id) }} className="group">
      <Card className="h-full hover:bg-neutral-100 dark:hover:bg-card/60">
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center gap-2 justify-between">
            <h2 className="font-bold">{event.title}</h2>
            <ArrowUpRightIcon className="w-4 h-4 hidden group-hover:block" />
          </div>
          <span className="text-muted-foreground line-clamp-3">{event.description}</span>
          <div className="flex flex-col gap-2">
            {!onSameDay ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <CalendarIcon className="w-4 h-4" />
                <span>
                  {dateTimeFormatter.format(event.start)} - {dateTimeFormatter.format(event.end)}
                </span>
                {pastEvent && (
                  <Badge variant="destructive">
                    <Trans>Past event</Trans>
                  </Badge>
                )}
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CalendarIcon className="w-4 h-4" />
                  <span>{dateFormatter.format(event.start)}</span>
                  {pastEvent && (
                    <Badge variant="destructive">
                      <Trans>Past event</Trans>
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <ClockIcon className="w-4 h-4" />
                  <span>
                    {timeFormatter.format(event.start)} - {timeFormatter.format(event.end)}
                  </span>
                </div>
              </>
            )}
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPinIcon className="w-4 h-4" />
              <span>{event.location}</span>
            </div>
            {(event.capacity !== null || attending !== 0) && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <UsersIcon className="w-4 h-4" />
                <span>
                  {event.capacity && attending !== 0 && (
                    <Trans>
                      {attending} of {event.capacity} spots taken
                    </Trans>
                  )}
                  {event.capacity && attending === 0 && (
                    <Trans>{event.capacity} spots available</Trans>
                  )}
                  {event.capacity === null && attending !== 0 && (
                    <Trans>{attending} attending</Trans>
                  )}
                </span>
                {userReservation > 0 && (
                  <Badge>
                    <Trans>{userReservation} reserved</Trans>
                  </Badge>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
