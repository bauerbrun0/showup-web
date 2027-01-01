import { TanStackDevtools } from "@tanstack/react-devtools";

import "../styles.css";
import { HeadContent, Outlet, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import { AppLayout } from "@/components/layouts/AppLayout";
import { Toaster } from "@/components/ui/sonner";
import { initializeAppOnce } from "@/lib/initializeApp";
import { AppProviders } from "@/providers/AppProviders";

export const Route = createRootRoute({
  component: RootComponent,
  beforeLoad: async ({ preload }) => {
    if (preload) {
      return;
    }

    await initializeAppOnce();
  },
  head: () => ({
    links: [
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
    ],
  }),
});

function RootComponent() {
  return (
    <>
      <HeadContent />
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
        <Toaster visibleToasts={5} expand={true} />
      </AppProviders>
    </>
  );
}
