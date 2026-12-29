import { Trans } from "@lingui/react/macro";

import type { Event } from "@/api/schemas/event";

import { useDateFormatters } from "@/hooks/use-dateformatters";

import { SectionHeading } from "./SectionHeading";

interface Props {
  event: Event;
}

export function Details({ event }: Props) {
  const { dateTimeFormatter } = useDateFormatters();

  return (
    <div className="flex flex-col gap-4">
      <SectionHeading>
        <Trans>Details</Trans>
      </SectionHeading>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm">
            <Trans>Created</Trans>
          </span>
          <span className="text-sm text-muted-foreground">
            {dateTimeFormatter.format(event.createdAt)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">
            <Trans>Updated</Trans>
          </span>
          <span className="text-sm text-muted-foreground">
            {dateTimeFormatter.format(event.updatedAt)}
          </span>
        </div>
      </div>
    </div>
  );
}
