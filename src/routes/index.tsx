import { Trans } from "@lingui/react/macro";
import { createFileRoute } from "@tanstack/react-router";
import { useSelector } from "@tanstack/react-store";

import { Button } from "@/components/ui/button";
import { EventList } from "@/features/queryEvents/components/EventList";
import { appAtoms } from "@/stores/app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const user = useSelector(appAtoms.user);

  return (
    <div>
      <div className="mb-3 flex justify-between items-center">
        <h1 className="font-bold text-lg md:text-xl">
          <Trans>Events</Trans>
        </h1>
        {user?.isAdmin && (
          <Button>
            <Trans>Create event</Trans>
          </Button>
        )}
      </div>
      <EventList />
    </div>
  );
}
