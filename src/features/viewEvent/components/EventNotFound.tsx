import { Trans } from "@lingui/react/macro";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export function EventNotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>
          <Trans>404 - Event Not Found</Trans>
        </EmptyTitle>
        <EmptyDescription>
          <Trans>The event you're looking for doesn't exist.</Trans>
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Link to="/">
          <Button variant="link">
            <Trans>Back to events</Trans>
          </Button>
        </Link>
      </EmptyContent>
    </Empty>
  );
}
