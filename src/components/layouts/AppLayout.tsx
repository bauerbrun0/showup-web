import { useEffect } from "react";
import { toast } from "sonner";

import { getHealth } from "#/api/requests/health";
import { m } from "#/paraglide/messages";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Header } from "./header/Header";
import { AppSidebar } from "./sidebar/AppSidebar";

interface Props {
  children: React.ReactNode;
}

export function AppLayout({ children }: Props) {
  async function checkServerConnection() {
    try {
      await getHealth();
    } catch (error: unknown) {
      toast.error(m.server_connection_failed());
      console.error("Health check failed:", error);
    }
  }

  useEffect(() => {
    checkServerConnection();
  }, []);

  return (
    <ThemeProvider>
      <TooltipProvider>
        <SidebarProvider defaultOpen={false}>
          <AppSidebar />
          <div className="w-full">
            <Header />
            <main className="container mx-auto px-4 py-3">{children}</main>
          </div>
        </SidebarProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}
