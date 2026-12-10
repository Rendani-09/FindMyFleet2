import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";

export const Layout = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-background px-4 md:hidden">
            <SidebarTrigger aria-label="Open main menu" className="h-9 w-9" />
            <span className="font-semibold text-foreground">FindMyFleet</span>
          </header>
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
};
