import { t } from "@lingui/core/macro";
import { TanStackDevtools } from "@tanstack/react-devtools";

import "../styles.css";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { toast } from "sonner";

import { isUnauthorizedError } from "@/api/helpers";
import { getHealth } from "@/api/requests";
import { AppLayout } from "@/components/layouts/AppLayout";
import { Toaster } from "@/components/ui/sonner";
import { fetchAndStoreAuthenticatedUser } from "@/features/getAuthenticatedUser/fetchAndStoreUser";
import { showUnexpectedErrorToast } from "@/lib/toast";
import { AppProviders } from "@/providers/AppProviders";

export const Route = createRootRoute({
  component: RootComponent,
  beforeLoad: async () => {
    try {
      await getHealth();
    } catch (error: unknown) {
      toast.error(t`Unable to reach the server.`);
      console.error("Health check failed:", error);
    }

    try {
      await fetchAndStoreAuthenticatedUser();
    } catch (error: unknown) {
      if (isUnauthorizedError(error)) {
        return;
      }

      showUnexpectedErrorToast(error);
    }
  },
});

function RootComponent() {
  return (
    <AppProviders>
      <AppLayout>
        <Outlet />
      </AppLayout>
      <TanStackDevtools
        config={{
          position: "bottom-right",
        }}
        plugins={[
          {
            name: "TanStack Router",
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
      <Toaster />
    </AppProviders>
  );
}
