import { Trans } from "@lingui/react/macro";
import { EditIcon, TrashIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import { SectionHeading } from "./SectionHeading";

export function AdminSection() {
  return (
    <div className="flex flex-col gap-4">
      <SectionHeading>
        <Trans>Administration</Trans>
      </SectionHeading>
      <div className="flex flex-col gap-3">
        <Button variant="secondary" className="flex items-center gap-3 cursor-pointer">
          <EditIcon />
          <span>
            <Trans>Edit event</Trans>
          </span>
        </Button>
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
