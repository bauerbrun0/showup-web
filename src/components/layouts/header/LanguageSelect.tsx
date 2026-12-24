import { Trans } from "@lingui/react/macro";
import { useAtom } from "@tanstack/react-store";
import { cn } from "cn";

import type { Locale } from "@/i18n/types";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { appAtoms } from "@/stores/app";

const localeFlags: Record<Locale, string> = {
  en: "gb",
  hu: "hu",
};

const languages: { label: string; value: Locale }[] = [
  { label: "English", value: "en" },
  { label: "Magyar", value: "hu" },
];

export function LanguageSelect() {
  const [locale, setLocale] = useAtom(appAtoms.locale);

  return (
    <Select items={languages} value={locale} onValueChange={(value) => value && setLocale(value)}>
      <SelectTrigger className="w-full max-w-48">
        <span className={cn("fi", `fi-${localeFlags[locale]}`)} />
        <span className="hidden sm:block">
          <SelectValue />
        </span>
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>
            <Trans>Select Language</Trans>
          </SelectLabel>
          {languages.map((language) => (
            <SelectItem key={language.value} value={language.value}>
              <span className={cn("fi", `fi-${localeFlags[language.value]}`)} />
              {language.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
