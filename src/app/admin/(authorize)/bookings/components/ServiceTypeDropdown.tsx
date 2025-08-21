"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, Plane, Route, Car, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ServiceTypeDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleServiceSelect = (serviceType: string) => {
    setIsOpen(false);

    // Redirection vers la page appropriée selon le type de service
    switch (serviceType) {
      case "airport_shuttle":
        toast.info("Création d'une navette aéroport", {
          description: "Redirection vers le formulaire",
        });
        router.push("/admin/bookings/create/airport-shuttle");
        break;
      case "inter_city":
        toast.info("Création d'un trajet inter-ville", {
          description: "Redirection vers le formulaire",
        });
        router.push("/admin/bookings/create/inter-city");
        break;
      case "rental":
        toast.info("Création d'une location de véhicule", {
          description: "Redirection vers le formulaire",
        });
        router.push("/admin/bookings/create/rental");
        break;
      default:
        break;
    }
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nouvelle Réservation
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem
          onClick={() => handleServiceSelect("airport_shuttle")}
          className="flex items-center gap-3 p-3 cursor-pointer hover:bg-blue-50"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
            <Plane className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900">Navette Aéroport</div>
            <div className="text-sm text-gray-500">
              Transport vers/depuis l&apos;aéroport
            </div>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleServiceSelect("inter_city")}
          className="flex items-center gap-3 p-3 cursor-pointer hover:bg-green-50"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg">
            <Route className="w-4 h-4 text-green-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900">Trajet Inter-Ville</div>
            <div className="text-sm text-gray-500">Transport entre villes</div>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => handleServiceSelect("rental")}
          className="flex items-center gap-3 p-3 cursor-pointer hover:bg-purple-50"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-purple-100 rounded-lg">
            <Car className="w-4 h-4 text-purple-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900">
              Location de Véhicule
            </div>
            <div className="text-sm text-gray-500">
              Location avec ou sans chauffeur
            </div>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
