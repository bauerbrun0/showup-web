import { i18n } from "@lingui/core";

import { localeSchema, type Locale } from "./types";

export function changeLanguage(locale: Locale) {
  i18n.activate(locale);
  storeLocale(locale);
  document.documentElement.setAttribute("lang", locale);
}

export function getInitialLocale(): Locale {
  const locale = getStoredLocale() ?? "en";
  document.documentElement.setAttribute("lang", locale);
  return locale;
}

function getStoredLocale(): Locale | null {
  const schema = localeSchema.nullable();
  const { data, error } = schema.safeParse(window.localStorage.getItem("lang"));
  if (error) return null;
  return data;
}

function storeLocale(locale: Locale) {
  window.localStorage.setItem("lang", locale);
}
