import { createAtom } from "@tanstack/react-store";

import type { Locale } from "#/i18n/types";

import { changeLanguage, getInitialLocale } from "#/i18n";

export const appAtoms = {
  locale: createAtom<Locale>(getInitialLocale()),
};

appAtoms.locale.subscribe((locale) => {
  changeLanguage(locale);
});
