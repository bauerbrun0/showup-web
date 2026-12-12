import { Link } from "@tanstack/react-router";
import { PanelLeftIcon } from "lucide-react";
import { useState } from "react";

import { m } from "#/paraglide/messages";
import { Button } from "@/components/ui/button";
import { CalendarCheckIcon } from "@/components/ui/calendar-check";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { useSidebar } from "@/components/ui/sidebar";

import { LanguageSelect } from "./LanguageSelect";
import { NavigationMenu } from "./NavigationMenu";
import { UserDropdown } from "./UserDropdown";

export function Header() {
  const [user] = useState(true);
  const [onLoginPage] = useState(false);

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
          <CalendarCheckIcon size={25} />
          <span className="block text-sm font-semibold sm:block">ShowUp</span>
        </div>
        <div className="hidden w-full sm:block">
          <NavigationMenu />
        </div>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <LanguageSelect />
          {user && <UserDropdown />}
          {!user && !onLoginPage && (
            <Link to="/">
              <Button className="cursor-pointer">{m.auth_login()}</Button>
            </Link>
          )}
          {!user && onLoginPage && (
            <Link to="/">
              <Button className="cursor-pointer">{m.auth_register()}</Button>
            </Link>
          )}
        </div>
      </div>
      <Separator />
    </header>
  );
}
