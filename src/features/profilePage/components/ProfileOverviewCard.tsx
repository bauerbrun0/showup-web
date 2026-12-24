import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { CalendarIcon, MailIcon, type LucideIcon } from "lucide-react";
import { useMemo } from "react";

import type { User } from "@/api/schemas/user";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { UserAvatar } from "@/components/UserAvatar";

interface Props {
  user: User;
}

export function ProfileOverviewCard({ user }: Props) {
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
