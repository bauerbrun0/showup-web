import { Trans } from "@lingui/react/macro";
import { useQueryClient } from "@tanstack/react-query";
import { useSelector } from "@tanstack/react-store";
import { RefreshCcwIcon, SearchXIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";

import { searchValueAtom } from "../store";

export function NoEventFound() {
  const queryClient = useQueryClient();
  const searchValue = useSelector(searchValueAtom);

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchXIcon />
        </EmptyMedia>
        <EmptyTitle>
          <Trans>No event found</Trans>
        </EmptyTitle>
        <EmptyDescription>
          {searchValue ? (
            <Trans>No events match your search. Try different keywords.</Trans>
          ) : (
            <Trans>There are no events available right now.</Trans>
          )}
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
