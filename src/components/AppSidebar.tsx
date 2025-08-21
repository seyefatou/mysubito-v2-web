"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import {
  Home,
  BarChart3,
  Settings,
  LogOut,
  CircleUser,
  Calendar,
  Clock,
  CalendarCheck,
  Logs,
  Building2,
  Users,
  ShieldUser,
  Map,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";

// Menu items pour l'admin portal
const menuItems = [
  {
    title: "Tableau de bord",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Analytics",
    url: "/analytics",
    icon: BarChart3,
  },
];

// Menu items pour l'admin portal
const usersItems = [
  {
    title: "Administrateurs",
    url: "/admin/users/administrateurs",
    icon: ShieldUser,
  },
  {
    title: "Entreprises",
    url: "/admin/companies",
    icon: Building2,
  },
  {
    title: "Clients",
    url: "/admin/users/clients",
    icon: Users,
  },
  {
    title: "Chauffeurs",
    url: "/admin/users/drivers",
    icon: ShieldUser,
  },
];

const bookingsItems = [
  {
    title: "Réservations",
    url: "/admin/bookings",
    icon: Calendar,
  },
  {
    title: "Réservations en attente",
    url: "/admin/bookings/pending",
    icon: Clock,
  },
  {
    title: "Réservations du jour",
    url: "/admin/bookings/today",
    icon: CalendarCheck,
  },
];

const menuSettingsItems = [
  {
    title: "Paramètres",
    url: "/admin/parametres",
    icon: Settings,
  },
  {
    title: "Trajets",
    url: "/admin/trajets",
    icon: Map,
  },
  {
    title: "Logs d'audit",
    url: "/admin/logs",
    icon: Logs,
  },
];

export function AppSidebar() {
  const { admin, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-border p-4 h-14">
        <div className="flex items-center gap-2">
          <div className="flex flex-col">
            <span className="font-semibold text-sm">Mysubito.net</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Bookings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {bookingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Users</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {usersItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuSettingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border p-4">
        <div className="flex flex-col items-start gap-2">
          <div className="flex items-start gap-2">
            <CircleUser className="h-4 w-4" />
            <span className="text-sm font-medium">
              {admin?.prenom} {admin?.nom}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className=" flex items-start gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Déconnexion</span>
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
