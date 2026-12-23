import { Trans } from "@lingui/react/macro";
import { Link } from "@tanstack/react-router";
import { useSelector } from "@tanstack/react-store";
import { LogOutIcon, UserIcon } from "lucide-react";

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
import { appAtoms } from "@/stores/app";

export function UserDropdown() {
  const user = useSelector(appAtoms.user);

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
            <Link className="flex w-full items-center gap-2" to="/">
              <UserIcon />
              <Trans>Profile</Trans>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer"
            variant="destructive"
            onClick={() => console.log("Log out clicked")}
          >
            <LogOutIcon />
            <Trans>Log out</Trans>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
