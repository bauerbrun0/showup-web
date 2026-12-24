import { createFileRoute, redirect } from "@tanstack/react-router";

import { RegistrationForm } from "@/features/registration/components/RegistrationForm";
import { appAtoms } from "@/stores/app";

export const Route = createFileRoute("/register")({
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
      <RegistrationForm />
    </div>
  );
}
