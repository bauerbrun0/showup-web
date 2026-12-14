import { Trans } from "@lingui/react/macro";
import { Link } from "@tanstack/react-router";

import {
  NavigationMenu as ShadcnNavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

interface Props {
  className?: string;
}

export function NavigationMenu({ className }: Props) {
  return (
    <ShadcnNavigationMenu className={className}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            render={
              <Link to="/">
                <Trans>Events</Trans>
              </Link>
            }
          />
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            render={
              <Link to="/">
                <Trans>Bookings</Trans>
              </Link>
            }
          />
        </NavigationMenuItem>
      </NavigationMenuList>
    </ShadcnNavigationMenu>
  );
}
