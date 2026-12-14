import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { messages as enMessages } from "#/i18n/locales/en/messages";
import { messages as huMessages } from "#/i18n/locales/hu/messages";
import { appAtoms } from "#/stores/app";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";

const queryClient = new QueryClient();

i18n.load({
  en: enMessages,
  hu: huMessages,
});
i18n.activate(appAtoms.locale.get());

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </I18nProvider>
  );
}
