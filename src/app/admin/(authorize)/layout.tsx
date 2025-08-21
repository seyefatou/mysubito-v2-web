"use client";

import { AppSidebar } from "@/components/AppSidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import HeaderAdmin from "@/components/HeaderAdmin";

export default function AuthorizeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-muted">
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset
          aria-labelledby="page-title"
          className="w-full max-w-none px-0"
        >
          <HeaderAdmin />
          <main className="flex-1 overflow-auto p-4">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
