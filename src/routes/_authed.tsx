import { t } from "@lingui/core/macro";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { toast } from "sonner";

import { appAtoms } from "@/stores/app";

export const Route = createFileRoute("/_authed")({
  beforeLoad: ({ preload }) => {
    if (preload) {
      return;
    }

    if (!appAtoms.user.get()) {
      toast.error(t`You have to log in to access this page!`);
      throw redirect({ to: "/login" });
    }
  },
});
