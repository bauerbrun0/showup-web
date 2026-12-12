import { cn } from "cn";
import { useEffect, useState } from "react";

import { m } from "#/paraglide/messages";
import { getLocale, type Locale, setLocale } from "#/paraglide/runtime";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const localeFlags: Record<Locale, string> = {
  en: "gb",
  hu: "hu",
};

export function LanguageSelect() {
  const languages: { label: string; value: Locale }[] = [
    { label: m.lang_en(), value: "en" },
    { label: m.lang_hu(), value: "hu" },
  ];

  const [value, setValue] = useState<Locale>(getLocale());

  useEffect(() => {
    setLocale(value);
  }, [value]);

  return (
    <Select items={languages} value={value} onValueChange={(locale) => locale && setValue(locale)}>
      <SelectTrigger className="w-full max-w-48">
        <span className={cn("fi", `fi-${localeFlags[value]}`)} />
        <span className="hidden sm:block">
          <SelectValue />
        </span>
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>{m.lang_select()}</SelectLabel>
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
