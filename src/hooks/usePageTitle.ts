import { usePathname } from "next/navigation";
import { getPageTitle } from "@/config/pageTitles";

export function usePageTitle(): string {
  const pathname = usePathname();
  return getPageTitle(pathname);
}
