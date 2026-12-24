import { createFileRoute, redirect } from "@tanstack/react-router";

import { LoginForm } from "@/features/login/components/LoginForm";
import { appAtoms } from "@/stores/app";

export const Route = createFileRoute("/login")({
  component: RouteComponent,
  beforeLoad: () => {
    if (appAtoms.user.get()) {
      throw redirect({ to: "/" });
    }
  },
});

function RouteComponent() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <LoginForm />
    </div>
  );
}
