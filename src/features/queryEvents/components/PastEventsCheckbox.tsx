import { Trans } from "@lingui/react/macro";
import { useAtom } from "@tanstack/react-store";

import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Label } from "@/components/ui/label";

import { showPastEventsAtom } from "../store";

export function PastEventsCheckbox() {
  const [showPastEvents, setShowPastEvents] = useAtom(showPastEventsAtom);

  return (
    <Field orientation="horizontal">
      <Checkbox
        id="past-events-checkbox"
        checked={showPastEvents}
        onCheckedChange={setShowPastEvents}
      />
      <Label htmlFor="past-events-checkbox">
        <Trans>Show past events</Trans>
      </Label>
    </Field>
  );
}
