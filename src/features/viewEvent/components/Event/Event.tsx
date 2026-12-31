import { useSelector } from "@tanstack/react-store";

import type { Event } from "@/api/schemas/event";

import { Separator } from "@/components/ui/separator";
import { appAtoms } from "@/stores/app";

import { AdminSection } from "./AdminSection";
import { Attendance } from "./Attendance";
import { DateCards } from "./DateCards";
import { Description } from "./Description";
import { Details } from "./Details";
import { Location } from "./Location";
import { Navigation } from "./Navigation";
import { Organizer } from "./Organizer";

export function Event({ event }: { event: Event }) {
  const user = useSelector(appAtoms.user);

  const upcomingEvent = event.start > new Date();

  return (
    <div className="flex flex-col gap-5">
      <Navigation upcomingEvent={upcomingEvent} />
      <div className="flex flex-col gap-3">
        <h2 className="md:text-lg font-bold">{event.title}</h2>
        <Location location={event.location} />
        <DateCards startDate={event.start} endDate={event.end} />
      </div>
      <Description description={event.description} />
      <Separator />
      <Attendance event={event} />
      <Separator />
      <Organizer organizer={event.user} />
      <Separator />
      <Details event={event} />
      {user?.isAdmin && (
        <>
          <Separator />
          <AdminSection event={event} />
        </>
      )}
    </div>
  );
}
