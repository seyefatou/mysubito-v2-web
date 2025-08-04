"use client";

import { SidebarTrigger } from "./ui/sidebar";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function HeaderAdmin() {
  const pageTitle = usePageTitle();

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <h1 id="page-title" className="text-lg font-semibold">
        {pageTitle}
      </h1>
    </header>
  );
}
