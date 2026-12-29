import { Trans } from "@lingui/react/macro";
import { Link } from "@tanstack/react-router";
import { ChevronsLeftIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Props {
  upcomingEvent: boolean;
}

export function Navigation({ upcomingEvent }: Props) {
  return (
    <div className="flex items-center justify-between">
      <Link to="/">
        <Button variant="ghost" className="flex items-center gap-2 cursor-pointer">
          <ChevronsLeftIcon className="w-4 h-4" />
          <Trans>Back to events</Trans>
        </Button>
      </Link>
      {upcomingEvent ? (
        <Badge>
          <Trans>Upcoming</Trans>
        </Badge>
      ) : (
        <Badge variant="destructive">
          <Trans>Past Event</Trans>
        </Badge>
      )}
    </div>
  );
}
