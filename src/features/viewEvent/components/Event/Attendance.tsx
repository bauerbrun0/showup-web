import { Trans } from "@lingui/react/macro";
import { Link } from "@tanstack/react-router";
import { useSelector } from "@tanstack/react-store";

import type { Event } from "@/api/schemas/event";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { appAtoms } from "@/stores/app";

import { SectionHeading } from "./SectionHeading";

interface Props {
  event: Event;
}

export function Attendance({ event }: Props) {
  const user = useSelector(appAtoms.user);

  const upcomingEvent = event.start > new Date();

  const attending = event.capacity
    ? Math.floor(Math.random() * (event.capacity - 1))
    : Math.floor(Math.random() * 99);

  const userReservation = Math.floor(Math.random() * attending);
  const spotsLeft = event.capacity && event.capacity - attending;
  const canReserve = spotsLeft !== null ? spotsLeft > 0 : true;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 items-center justify-between">
        <SectionHeading>
          <Trans>Attendance</Trans>
        </SectionHeading>
        <span className="text-muted-foreground">
          {event.capacity ? (
            <Trans>
              {attending} out of {event.capacity} spots taken
            </Trans>
          ) : (
            <Trans>{attending} attending</Trans>
          )}
        </span>
      </div>
      {event.capacity && (
        <div className="flex flex-col gap-2">
          <Progress value={Math.floor((attending / event.capacity) * 100)} className="w-full" />
          <span className="text-muted-foreground">
            <Trans>{event.capacity - attending} spots remaining</Trans>
          </span>
        </div>
      )}
      <Card>
        <CardHeader>
          <CardTitle>
            <Trans>Your reservation</Trans>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {user && userReservation > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">
                <Trans>Reserved spots</Trans>
              </span>
              <span className="font-bold">{userReservation}</span>
            </div>
          )}

          {user === null && (
            <Link to="/login">
              <Button className="w-full cursor-pointer">
                <Trans>Log in to reserve</Trans>
              </Button>
            </Link>
          )}

          {user && upcomingEvent && userReservation > 0 && (
            <Button variant="destructive" className="w-full cursor-pointer">
              <Trans>Cancel reservation</Trans>
            </Button>
          )}

          {user && upcomingEvent && userReservation === 0 && canReserve && (
            <Button className="w-full cursor-pointer">
              <Trans>Reserve</Trans>
            </Button>
          )}

          {user && upcomingEvent && userReservation === 0 && !canReserve && (
            <Button className="w-full cursor-not-allowed" disabled>
              <Trans>Event full</Trans>
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
