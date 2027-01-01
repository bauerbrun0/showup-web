import { Trans } from "@lingui/react/macro";
import { Link } from "@tanstack/react-router";
import { GlobeXIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export function ErrorPage() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <GlobeXIcon />
        </EmptyMedia>
        <EmptyTitle>
          <Trans>An unexpected error occured.</Trans>
        </EmptyTitle>
        <EmptyDescription>
          <Trans>
            Something went wrong while loading this page. Please try again later or return to the
            homepage.
          </Trans>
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
