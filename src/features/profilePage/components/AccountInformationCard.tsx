import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { useMemo } from "react";

import type { User } from "@/api/schemas/user";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { ProfileInformation } from "./ProfileInformation";

interface Props {
  user: User;
}

export function AccountInformationCard({ user }: Props) {
  const { i18n } = useLingui();
  const dateFormatter = useMemo(
    () => new Intl.DateTimeFormat(i18n.locale, { dateStyle: "medium" }),
    [i18n.locale],
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Trans>Account Information</Trans>
        </CardTitle>
        <CardDescription>
          <Trans>See your account information below.</Trans>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-7">
        <ProfileInformation title={t`Role`} value={user.isAdmin ? t`Admin` : t`User`} />
        <ProfileInformation title={t`Created`} value={dateFormatter.format(user.createdAt)} />
        <ProfileInformation title={t`Last updated`} value={dateFormatter.format(user.createdAt)} />
      </CardContent>
    </Card>
  );
}
