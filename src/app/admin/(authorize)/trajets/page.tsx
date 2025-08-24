"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Plane, PlaneIcon, Route } from "lucide-react";
import TrajetInterVilleTab from "./components/TrajetInterVilleTab";
import TrajetAeroportTab from "./components/TrajetAeroportTab";
import { useAuthAdmin } from "@/hooks/useAuthAdmin";

export default function TrajetsPage() {
  const { admin, loading: authLoading } = useAuthAdmin();

  // Affichage de chargement si les données ne sont pas encore disponibles
  if (authLoading || !admin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Chargement de votre profil...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Trajets</h1>
        <p className="text-gray-600">
          Gérez vos trajets et les véhicules associés
        </p>
      </div>

      <Tabs defaultValue="trajet-aeroport" className="w-full">
        <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:grid-cols-6">
          <TabsTrigger
            value="trajet-aeroport"
            className="flex items-center gap-2"
          >
            <PlaneIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Trajet Aéroport</span>
          </TabsTrigger>
          <TabsTrigger
            value="trajet-inter-ville"
            className="flex items-center gap-2"
          >
            <Route className="w-4 h-4" />
            <span className="hidden sm:inline">Trajet Inter-ville</span>
          </TabsTrigger>
        </TabsList>

        <div className="mt-8">
          <TabsContent value="trajet-aeroport">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plane className="w-5 h-5" />
                  Trajets Aéroport
                </CardTitle>
                <CardDescription>
                  Configurez les trajets et tarifs pour les transferts aéroport
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TrajetAeroportTab />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trajet-inter-ville">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Route className="w-5 h-5" />
                  Trajets Inter-ville
                </CardTitle>
                <CardDescription>
                  Gérez les trajets et tarifs pour les transferts inter-villes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TrajetInterVilleTab />
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
