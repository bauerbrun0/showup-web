import { SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Header } from "./header/Header";
import { AppSidebar } from "./sidebar/AppSidebar";

interface Props {
  children: React.ReactNode;
}

export function AppLayout({ children }: Props) {
  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen={false}>
        <AppSidebar />
        <div className="w-full">
          <Header />
          <main>{children}</main>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}
