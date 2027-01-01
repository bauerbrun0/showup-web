import { Trans, useLingui } from "@lingui/react/macro";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useSelector } from "@tanstack/react-store";
import { LogOutIcon, UserIcon } from "lucide-react";
import { toast } from "sonner";

import type { User } from "@/api/schemas/user";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "@/components/UserAvatar";
import { logoutUser } from "@/features/logout/logoutUser";
import { showUnexpectedErrorToast } from "@/lib/toast";
import { appAtoms } from "@/stores/app";

export function UserDropdown() {
  const { t } = useLingui();
  const user = useSelector(appAtoms.user);
  const queryClient = useQueryClient();

  async function onLogout() {
    try {
      await logoutUser();
      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({ queryKey: ["event"] });
      toast.success(t`You've successfully logged out!`);
    } catch (error: unknown) {
      showUnexpectedErrorToast(error);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 cursor-pointer overflow-hidden rounded-full"
          >
            <UserAvatar seed={(user as User).email} animation={true} />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-36">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Link className="flex w-full items-center gap-2" to="/profile">
              <UserIcon />
              <Trans>Profile</Trans>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer" variant="destructive" onClick={onLogout}>
            <LogOutIcon />
            <Trans>Log out</Trans>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
