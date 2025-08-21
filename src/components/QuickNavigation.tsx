"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, Car, Navigation } from "lucide-react";

export function QuickNavigation() {
  const router = useRouter();

  const navigationItems = [
    {
      title: "Page Principale des Réservations",
      description: "Voir toutes les réservations avec boutons de modification",
      route: "/admin/bookings",
      icon: Navigation,
      color: "bg-blue-500",
    },
    {
      title: "Détails Navette Aéroport",
      description: "Page de détails avec bouton de modification",
      route: "/admin/bookings/airport/1",
      icon: Plane,
      color: "bg-green-500",
    },
    {
      title: "Modifier Navette Aéroport",
      description: "Page de modification des réservations aéroport",
      route: "/admin/bookings/airport/1/edit",
      icon: Plane,
      color: "bg-green-600",
    },
    {
      title: "Détails Inter-Villes",
      description: "Page de détails avec bouton de modification",
      route: "/admin/bookings/inter-city/1",
      icon: Car,
      color: "bg-purple-500",
    },
    {
      title: "Modifier Inter-Villes",
      description: "Page de modification des réservations inter-villes",
      route: "/admin/bookings/inter-city/1/edit",
      icon: Car,
      color: "bg-purple-600",
    },
    {
      title: "Détails Location",
      description: "Page de détails avec bouton de modification",
      route: "/admin/bookings/rental/1",
      icon: Car,
      color: "bg-orange-500",
    },
    {
      title: "Modifier Location",
      description: "Page de modification des réservations de location",
      route: "/admin/bookings/rental/1/edit",
      icon: Car,
      color: "bg-orange-600",
    },
    {
      title: "Test API",
      description: "Tester l'API des réservations",
      route: "/test-api",
      icon: Navigation,
      color: "bg-red-500",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Navigation Rapide - Test des Pages</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Button
                key={item.route}
                variant="outline"
                className="h-auto p-4 flex flex-col items-start gap-2 text-left"
                onClick={() => router.push(item.route)}
              >
                <div className="flex items-center gap-2 w-full">
                  <div className={`p-2 rounded-lg ${item.color}`}>
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{item.title}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {item.description}
                    </div>
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
