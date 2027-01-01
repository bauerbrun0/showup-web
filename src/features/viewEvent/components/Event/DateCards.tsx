import { Trans } from "@lingui/react/macro";

import { Card, CardContent } from "@/components/ui/card";
import { useDateFormatters } from "@/hooks/use-dateformatters";

interface Props {
  startDate: Date;
  endDate: Date;
}

export function DateCards({ startDate, endDate }: Props) {
  const { dateFormatter, timeFormatter } = useDateFormatters();

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <Card className="grow">
        <CardContent className="flex flex-col gap-2">
          <span className="text-muted-foreground">
            <Trans>Start</Trans>
          </span>
          <span className="font-bold text-lg">{dateFormatter.format(startDate)}</span>
          <span className="text-muted-foreground">{timeFormatter.format(startDate)}</span>
        </CardContent>
      </Card>
      <Card className="grow">
        <CardContent className="flex flex-col gap-2">
          <span className="text-muted-foreground">
            <Trans>End</Trans>
          </span>
          <span className="font-bold text-lg">{dateFormatter.format(endDate)}</span>
          <span className="text-muted-foreground">{timeFormatter.format(endDate)}</span>
        </CardContent>
      </Card>
    </div>
  );
}
