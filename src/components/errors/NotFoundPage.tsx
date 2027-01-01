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

export function NotFoundPage() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>
          <Trans>404 - Not Found</Trans>
        </EmptyTitle>
        <EmptyDescription>
          <Trans>The page you're looking for doesn't exist.</Trans>
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Link to="/">
          <Button variant="link">
            <Trans>Back to homepage</Trans>
          </Button>
        </Link>
      </EmptyContent>
    </Empty>
  );
}
