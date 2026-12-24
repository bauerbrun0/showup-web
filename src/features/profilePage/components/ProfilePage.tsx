import { Trans } from "@lingui/react/macro";

import type { User } from "@/api/schemas/user";

import { AccountInformationCard } from "./AccountInformationCard";
import { PersonalInformationCard } from "./PersonalInformationCard";
import { ProfileOverviewCard } from "./ProfileOverviewCard";

interface Props {
  user: User;
}

export function ProfilePage({ user }: Props) {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="mb-3 font-bold text-lg md:text-xl">
        <Trans>Profile</Trans>
      </h1>
      <div className="flex flex-col gap-4 md:gap-6">
        <ProfileOverviewCard user={user} />
        <PersonalInformationCard user={user} />
        <AccountInformationCard user={user} />
      </div>
    </div>
  );
}
