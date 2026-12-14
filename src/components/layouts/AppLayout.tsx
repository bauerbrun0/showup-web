import { t } from "@lingui/core/macro";
import { useEffect } from "react";
import { toast } from "sonner";

import { getHealth } from "#/api/requests/health";
import { SidebarProvider } from "@/components/ui/sidebar";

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
      toast.error(t`Unable to reach the server.`);
      console.error("Health check failed:", error);
    }
  }

  useEffect(() => {
    checkServerConnection();
  }, []);

  return (
    <SidebarProvider defaultOpen={false}>
      <AppSidebar />
      <div className="w-full">
        <Header />
        <main className="container mx-auto px-4 py-3">{children}</main>
      </div>
    </SidebarProvider>
  );
}
