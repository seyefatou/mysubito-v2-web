"use client";

import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Car,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  Plus,
  Settings,
  BarChart3,
  MapPin,
  Building,
  UserCheck,
  FileText,
  Activity,
} from "lucide-react";
import { formatPriceWithSuffix } from "@/lib/formatPrice";
import {
  getDashboardStats,
  ServiceType,
  type DashboardStats,
} from "@/lib/dashboardService";

interface QuickAction {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>({
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    completedBookings: 0,
    totalRevenue: 0,
    todayBookings: 0,
    totalDrivers: 0,
    totalClients: 0,
    totalCompanies: 0,
  });

  const [serviceType, setServiceType] = useState<ServiceType>({
    aeroportShuttle: 0,
    interCityBooking: 0,
    rentalCar: 0,
  });

  // Actions rapides disponibles
  const quickActions: QuickAction[] = [
    {
      title: "Nouvelle Réservation",
      description: "Créer une réservation pour un client",
      icon: <Plus className="w-6 h-6" />,
      href: "/admin/bookings/create/airport-shuttle",
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      title: "Réservations en Attente",
      description: "Gérer les réservations en attente de confirmation",
      icon: <Clock className="w-6 h-6" />,
      href: "/admin/bookings/pending",
      color: "bg-yellow-500 hover:bg-yellow-600",
    },
    {
      title: "Réservations du Jour",
      description: "Voir toutes les réservations prévues aujourd'hui",
      icon: <Calendar className="w-6 h-6" />,
      href: "/admin/bookings/today",
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      title: "Gestion des Chauffeurs",
      description: "Gérer les chauffeurs et leurs affectations",
      icon: <UserCheck className="w-6 h-6" />,
      href: "/admin/users/drivers",
      color: "bg-purple-500 hover:bg-purple-600",
    },
    {
      title: "Gestion des Clients",
      description: "Consulter et gérer la base clients",
      icon: <Users className="w-6 h-6" />,
      href: "/admin/users/clients",
      color: "bg-indigo-500 hover:bg-indigo-600",
    },
    {
      title: "Gestion des Entreprises",
      description: "Gérer les entreprises partenaires",
      icon: <Building className="w-6 h-6" />,
      href: "/admin/companies",
      color: "bg-orange-500 hover:bg-orange-600",
    },
    {
      title: "Analytics",
      description: "Consulter les statistiques détaillées",
      icon: <BarChart3 className="w-6 h-6" />,
      href: "/admin/analytics",
      color: "bg-teal-500 hover:bg-teal-600",
    },
    {
      title: "Paramètres",
      description: "Configurer les paramètres du système",
      icon: <Settings className="w-6 h-6" />,
      href: "/admin/parametres",
      color: "bg-gray-500 hover:bg-gray-600",
    },
  ];
  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Récupérer toutes les données en parallèle
      const [statsResponse] = await Promise.all([
        getDashboardStats(),
        // getRecentActivities(5),
      ]);

      if (statsResponse.status === 200) {
        setStats(statsResponse.data.stats);
        setServiceType(statsResponse.data.service);
      } else {
        console.warn(
          "Statut de réponse inattendu, utilisation des données par défaut"
        );

        // Données par défaut en cas d'échec de l'API
        setStats({
          totalBookings: 0,
          pendingBookings: 0,
          confirmedBookings: 0,
          completedBookings: 0,
          totalRevenue: 0,
          todayBookings: 0,
          totalDrivers: 0,
          totalClients: 0,
          totalCompanies: 0,
        });
      }
    } catch (error) {
      console.error("Erreur lors du chargement du dashboard:", error);
      toast.error("Erreur lors du chargement des données", {
        description: "Impossible de charger les informations du dashboard",
      });

      // En cas d'erreur, utiliser des données par défaut
      setStats({
        totalBookings: 0,
        pendingBookings: 0,
        confirmedBookings: 0,
        completedBookings: 0,
        totalRevenue: 0,
        todayBookings: 0,
        totalDrivers: 0,
        totalClients: 0,
        totalCompanies: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  // Charger les données du dashboard depuis l'API
  useEffect(() => {
    loadDashboardData();
  }, []);

  // Fonction pour naviguer vers une page
  const handleNavigation = (href: string) => {
    router.push(href);
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement du tableau de bord...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      {/* En-tête du dashboard */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Tableau de Bord Administrateur
        </h1>
        <p className="text-gray-600">
          Vue d&apos;ensemble de votre activité et gestion des réservations
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Dernière mise à jour :{" "}
          {new Date().toLocaleDateString("fr-FR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Réservations
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats.totalBookings.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-green-600">+12%</span> ce mois
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Réservations en Attente
                </p>
                <p className="text-3xl font-bold text-yellow-600">
                  {stats.pendingBookings}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-yellow-600">⚠️</span> Requiert attention
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Réservations du Jour
                </p>
                <p className="text-3xl font-bold text-green-600">
                  {stats.todayBookings}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-green-600">✓</span> Aujourd&apos;hui
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Chiffre d&apos;Affaires
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatPriceWithSuffix(Number(stats.totalRevenue))}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-green-600">+8%</span> ce mois
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Statistiques secondaires */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Chauffeurs Actifs
                </p>
                <p className="text-2xl font-bold text-purple-600">
                  {stats.totalDrivers}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Disponibles aujourd&apos;hui
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <UserCheck className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Clients Totaux
                </p>
                <p className="text-2xl font-bold text-indigo-600">
                  {stats.totalClients.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 mt-1">Base clients</p>
              </div>
              <div className="p-3 bg-indigo-100 rounded-full">
                <Users className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Entreprises</p>
                <p className="text-2xl font-bold text-orange-600">
                  {stats.totalCompanies}
                </p>
                <p className="text-xs text-gray-500 mt-1">Partenaires</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-full">
                <Building className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions rapides */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Actions Rapides
          </CardTitle>
          <CardDescription>
            Accédez rapidement aux fonctionnalités principales
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className={`h-auto p-4 flex flex-col items-center gap-3 ${action.color} text-white border-0 hover:scale-105 transition-transform`}
                onClick={() => handleNavigation(action.href)}
              >
                {action.icon}
                <div className="text-center">
                  <p className="font-semibold text-sm">{action.title}</p>
                  <p className="text-xs opacity-90">{action.description}</p>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Activités récentes et aperçu des réservations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Activités récentes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Activités Récentes
            </CardTitle>
            <CardDescription>
              Dernières actions et événements du système
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-center text-muted-foreground">
              <p>metrics ici</p>
            </div>
          </CardContent>
        </Card>

        {/* Aperçu des réservations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Aperçu des Réservations
            </CardTitle>
            <CardDescription>
              Statut des réservations par type de service
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <Car className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Navette Aéroport</p>
                    <p className="text-xs text-gray-600">Transferts aéroport</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">
                    {serviceType.aeroportShuttle}
                  </p>
                  <p className="text-xs text-gray-500">Confirmées</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-full">
                    <MapPin className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Inter-Villes</p>
                    <p className="text-xs text-gray-600">Trajets inter-cités</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">
                    {serviceType.interCityBooking}
                  </p>
                  <p className="text-xs text-gray-500">Confirmées</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-full">
                    <Car className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Location</p>
                    <p className="text-xs text-gray-600">
                      Véhicules en location
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-purple-600">
                    {serviceType.rentalCar}
                  </p>
                  <p className="text-xs text-gray-500">Actives</p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t">
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => handleNavigation("/admin/bookings")}
              >
                Voir toutes les réservations
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Indicateurs de performance */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Indicateurs de Performance
          </CardTitle>
          <CardDescription>
            Métriques clés pour évaluer la performance du service
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                98.5%
              </div>
              <p className="text-sm font-medium text-gray-700">
                Taux de Satisfaction
              </p>
              <p className="text-xs text-gray-500">Clients satisfaits</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                15 min
              </div>
              <p className="text-sm font-medium text-gray-700">
                Temps de Réponse
              </p>
              <p className="text-xs text-gray-500">Moyenne de réponse</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                99.2%
              </div>
              <p className="text-sm font-medium text-gray-700">
                Taux de Ponctualité
              </p>
              <p className="text-xs text-gray-500">Services à l&apos;heure</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
