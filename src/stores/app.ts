import { createAtom } from "@tanstack/react-store";

import type { User } from "@/api/schemas/user";
import type { Locale } from "@/i18n/types";

import { changeLanguage, getInitialLocale } from "@/i18n";

export const appAtoms = {
  locale: createAtom<Locale>(getInitialLocale()),
  user: createAtom<User | null>(null),
};

appAtoms.locale.subscribe((locale) => {
  changeLanguage(locale);
});
