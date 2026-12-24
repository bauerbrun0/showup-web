import type { LucideIcon } from "lucide-react";

import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { CalendarIcon, MailIcon } from "lucide-react";
import { useMemo } from "react";

import type { User } from "@/api/schemas/user";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UserAvatar } from "@/components/UserAvatar";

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

function ProfileOverviewCard({ user }: { user: User }) {
  const { i18n } = useLingui();
  const dateFormatter = useMemo(
    () => new Intl.DateTimeFormat(i18n.locale, { dateStyle: "medium" }),
    [i18n.locale],
  );

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="h-24 w-24 overflow-hidden rounded-full">
            <UserAvatar seed={user.email} />
          </div>
          <div className="flex flex-col gap-3 justify-center">
            <h2 className="font-bold text-lg">
              {user.firstName} {user.lastName}
            </h2>
            {user.isAdmin ? (
              <Badge>
                <Trans>Admin</Trans>
              </Badge>
            ) : (
              <Badge variant="secondary">
                <Trans>User</Trans>
              </Badge>
            )}
            <div className="flex gap-4">
              <ProfileMetadata text={user.email} Icon={MailIcon} />
              <ProfileMetadata
                text={t`Joined on ${dateFormatter.format(user.createdAt)}`}
                Icon={CalendarIcon}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProfileMetadata({ text, Icon }: { text: string; Icon: LucideIcon }) {
  return (
    <div className="flex gap-2 items-center text-sm text-muted-foreground">
      <Icon className="w-4 h-4" />
      <span>{text}</span>
    </div>
  );
}

function PersonalInformationCard({ user }: { user: User }) {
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

function AccountInformationCard({ user }: { user: User }) {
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

function ProfileInformation({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-bold">{title}</span>
      <span>{value}</span>
    </div>
  );
}
