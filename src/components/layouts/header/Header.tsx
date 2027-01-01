import { Trans } from "@lingui/react/macro";
import { Link, useLocation } from "@tanstack/react-router";
import { useSelector } from "@tanstack/react-store";
import { PanelLeftIcon } from "lucide-react";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import { CalendarCheckIcon, type CalendarCheckIconHandle } from "@/components/ui/calendar-check";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { useSidebar } from "@/components/ui/sidebar";
import { appAtoms } from "@/stores/app";

import { LanguageSelect } from "./LanguageSelect";
import { NavigationMenu } from "./NavigationMenu";
import { UserDropdown } from "./UserDropdown";

export function Header() {
  const user = useSelector(appAtoms.user);
  const location = useLocation();
  const calendarRef = useRef<CalendarCheckIconHandle>(null);

  const { toggleSidebar } = useSidebar();

  return (
    <header>
      <div className="container mx-auto flex items-center justify-between gap-6 px-4 py-3">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-lg"
            className="flex items-center sm:hidden"
            onClick={toggleSidebar}
          >
            <PanelLeftIcon />
          </Button>
          <Link
            to="/"
            className="flex items-center gap-2"
            onMouseEnter={() => calendarRef.current?.startAnimation()}
            onMouseLeave={() => calendarRef.current?.stopAnimation()}
          >
            <CalendarCheckIcon size={25} ref={calendarRef} />
            <span className="block text-sm font-semibold sm:block">ShowUp</span>
          </Link>
        </div>
        <div className="hidden w-full sm:block">
          <NavigationMenu />
        </div>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <LanguageSelect />
          {user && <UserDropdown />}
          {!user && location.pathname !== "/login" && (
            <Link to="/login">
              <Button className="cursor-pointer">
                <Trans>Log in</Trans>
              </Button>
            </Link>
          )}
          {!user && location.pathname === "/login" && (
            <Link to="/register">
              <Button className="cursor-pointer">
                <Trans>Register</Trans>
              </Button>
            </Link>
          )}
        </div>
      </div>
      <Separator />
    </header>
  );
}
