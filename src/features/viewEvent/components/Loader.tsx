import { Trans } from "@lingui/react/macro";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Spinner } from "@/components/ui/spinner";

export function Loader() {
  return (
    <Empty className="w-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Spinner />
        </EmptyMedia>
        <EmptyTitle>
          <Trans>Loading the event</Trans>
        </EmptyTitle>
        <EmptyDescription>
          <Trans>Please wait while we process your request. Do not refresh the page.</Trans>
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
