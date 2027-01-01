import { Trans } from "@lingui/react/macro";

import type { User } from "@/api/schemas/user";

import { UserAvatar } from "@/components/UserAvatar";

import { SectionHeading } from "./SectionHeading";

interface Props {
  organizer: User;
}

export function Organizer({ organizer }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <SectionHeading>
        <Trans>Organizer</Trans>
      </SectionHeading>
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 overflow-hidden rounded-full">
          <UserAvatar seed={organizer.email} />
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-sm">
            {organizer.firstName} {organizer.lastName}
          </span>
          <span className="text-muted-foreground text-xs">{organizer.email}</span>
        </div>
      </div>
    </div>
  );
}
