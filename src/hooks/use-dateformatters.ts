import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

export function useDateFormatters() {
  const { i18n } = useLingui();

  return useMemo(
    () => ({
      dateFormatter: new Intl.DateTimeFormat(i18n.locale, {
        dateStyle: "medium",
      }),
      dateTimeFormatter: new Intl.DateTimeFormat(i18n.locale, {
        dateStyle: "short",
        timeStyle: "short",
      }),
      timeFormatter: new Intl.DateTimeFormat(i18n.locale, {
        timeStyle: "short",
      }),
    }),
    [i18n.locale],
  );
}
