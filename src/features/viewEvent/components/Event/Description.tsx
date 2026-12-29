import { Trans } from "@lingui/react/macro";

import { SectionHeading } from "./SectionHeading";

interface Props {
  description: string;
}

export function Description({ description }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <SectionHeading>
        <Trans>About</Trans>
      </SectionHeading>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
