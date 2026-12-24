import { createFileRoute } from "@tanstack/react-router";
import { useSelector } from "@tanstack/react-store";

import type { User } from "@/api/schemas/user";

import { ProfilePage } from "@/features/profilePage/components/ProfilePage";
import { appAtoms } from "@/stores/app";

export const Route = createFileRoute("/_authed/profile")({
  component: RouteComponent,
  head: () => {
    const user = appAtoms.user.get();
    return { meta: [{ title: `${user?.firstName} ${user?.lastName} | ShowUp` }] };
  },
});

function RouteComponent() {
  const user = useSelector(appAtoms.user);

  return <ProfilePage user={user as User} />;
}
