import { Trans } from "@lingui/react/macro";
import { useQueryClient } from "@tanstack/react-query";
import { GlobeXIcon, RefreshCcwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";

export function Error() {
  const queryClient = useQueryClient();

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <GlobeXIcon />
        </EmptyMedia>
        <EmptyTitle>
          <Trans>An error occured</Trans>
        </EmptyTitle>
        <EmptyDescription>
          <Trans>Something went wrong while loading events.</Trans>
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button
          variant="outline"
          onClick={() => queryClient.invalidateQueries({ queryKey: ["events"] })}
        >
          <RefreshCcwIcon data-icon="inline-start" />
          <Trans>Retry</Trans>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
