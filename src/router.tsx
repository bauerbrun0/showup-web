import { createRouter as createTanStackRouter } from "@tanstack/react-router";

import { ErrorPage } from "./components/errors/ErrorPage";
import { NotFoundPage } from "./components/errors/NotFoundPage";
import { routeTree } from "./routeTree.gen";

export const PROTECTED_ROUTES = ["/profile", "/bookings"];

export const router = createTanStackRouter({
  routeTree,
  scrollRestoration: true,
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
  defaultNotFoundComponent: () => {
    return <NotFoundPage />;
  },
  defaultErrorComponent: (error) => {
    console.error(error);
    return <ErrorPage />;
  },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
