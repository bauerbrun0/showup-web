import { Trans } from "@lingui/react/macro";

import type { Event } from "@/api/schemas/event";

import { DeleteEventDialog } from "@/features/deleteEvent/components/DeleteEventDialog";
import { EditEventDialog } from "@/features/editEvent/components/EditEventDialog";

import { SectionHeading } from "./SectionHeading";

interface Props {
  event: Event;
}

export function AdminSection({ event }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <SectionHeading>
        <Trans>Administration</Trans>
      </SectionHeading>
      <div className="flex flex-col gap-3">
        <EditEventDialog event={event} />
        <DeleteEventDialog event={event} />
      </div>
    </div>
  );
}
