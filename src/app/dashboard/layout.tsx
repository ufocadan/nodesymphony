import type { Metadata } from "next";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebarContent } from "@/components/layout/app-sidebar-content";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Node Symphony Dashboard",
  description: "Explore the core concepts of Node.js.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <AppSidebarContent />
      </Sidebar>
      <SidebarInset>
        <main className="min-h-screen p-4 sm:p-6 lg:p-8 bg-background">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
