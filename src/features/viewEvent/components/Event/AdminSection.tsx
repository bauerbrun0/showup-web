import { Trans } from "@lingui/react/macro";
import { TrashIcon } from "lucide-react";

import type { Event } from "@/api/schemas/event";

import { Button } from "@/components/ui/button";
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
        <Button variant="destructive" className="flex items-center gap-3 cursor-pointer">
          <TrashIcon />
          <span>
            <Trans>Delete event</Trans>
          </span>
        </Button>
      </div>
    </div>
  );
}
