import { SidebarProvider } from "@/components/ui/sidebar";

import { Header } from "./header/Header";
import { AppSidebar } from "./sidebar/AppSidebar";

interface Props {
  children: React.ReactNode;
}

export function AppLayout({ children }: Props) {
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
