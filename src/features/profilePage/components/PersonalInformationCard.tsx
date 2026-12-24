import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";

import type { User } from "@/api/schemas/user";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { ProfileInformation } from "./ProfileInformation";

interface Props {
  user: User;
}

export function PersonalInformationCard({ user }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Trans>Personal Information</Trans>
        </CardTitle>
        <CardDescription>
          <Trans>See your personal details below.</Trans>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-7">
        <ProfileInformation title={t`First name`} value={user.firstName} />
        <ProfileInformation title={t`Last name`} value={user.lastName} />
        <ProfileInformation title={t`Email`} value={user.email} />
      </CardContent>
    </Card>
  );
}
