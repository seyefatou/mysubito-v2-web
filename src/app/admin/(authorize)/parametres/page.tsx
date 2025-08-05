"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User, Shield, Map, Car, Plane, Route, Loader2 } from "lucide-react";

// Composants pour chaque onglet
import ProfilTab from "./components/ProfilTab";
import SecuriteTab from "./components/SecuriteTab";
import CartographieTab from "./components/CartographieTab";
import VehiculeTab from "./components/VehiculeTab";
import TrajetAeroportTab from "./components/TrajetAeroportTab";
import TrajetInterVilleTab from "./components/TrajetInterVilleTab";

import { useAuth } from "@/hooks/useAuth";

export default function ParametresPage() {
  const {
    admin,
    updateProfile,
    resetPassword,
    loading: authLoading,
  } = useAuth();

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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Paramètres</h1>
        <p className="text-gray-600">
          Gérez vos préférences et configurations du système
        </p>
      </div>

      <Tabs defaultValue="profil" className="w-full">
        <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:grid-cols-6">
          <TabsTrigger value="profil" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Profil</span>
          </TabsTrigger>
          <TabsTrigger value="securite" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">Sécurité</span>
          </TabsTrigger>
          <TabsTrigger value="cartographie" className="flex items-center gap-2">
            <Map className="w-4 h-4" />
            <span className="hidden sm:inline">Cartographie</span>
          </TabsTrigger>
          <TabsTrigger value="vehicule" className="flex items-center gap-2">
            <Car className="w-4 h-4" />
            <span className="hidden sm:inline">Véhicule</span>
          </TabsTrigger>
          <TabsTrigger
            value="trajet-aeroport"
            className="flex items-center gap-2"
          >
            <Plane className="w-4 h-4" />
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
          <TabsContent value="profil">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Profil Utilisateur
                </CardTitle>
                <CardDescription>
                  Gérez vos informations personnelles et préférences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProfilTab admin={admin} onUpdateProfile={updateProfile} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="securite">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Sécurité
                </CardTitle>
                <CardDescription>
                  Configurez vos paramètres de sécurité et authentification
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SecuriteTab resetPassword={resetPassword} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cartographie">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="w-5 h-5" />
                  Cartographie
                </CardTitle>
                <CardDescription>
                  Gérez les cartes et zones de couverture
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CartographieTab />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vehicule">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="w-5 h-5" />
                  Véhicules
                </CardTitle>
                <CardDescription>
                  Gérez votre flotte de véhicules et leurs configurations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <VehiculeTab />
              </CardContent>
            </Card>
          </TabsContent>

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
