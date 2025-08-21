"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Bell,
  Car,
  Calendar,
  MapPin,
  Clock,
  User,
  Settings,
  LogOut,
  Plane,
  Navigation,
  CreditCard,
  Star,
  ChevronRight,
  Home,
} from "lucide-react";
import Image from "next/image";

function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  // Données mockées pour les réservations
  const reservations = [
    {
      id: 1,
      type: "Navette Aéroport",
      from: "Hôtel Le Marais",
      to: "Aéroport Charles de Gaulle",
      date: "2024-12-25",
      time: "14:30",
      status: "confirmée",
      price: "45€",
      icon: <Plane className="h-5 w-5" />,
    },
    {
      id: 2,
      type: "Transfert Inter-ville",
      from: "Paris",
      to: "Lyon",
      date: "2024-12-28",
      time: "09:00",
      status: "en attente",
      price: "120€",
      icon: <Navigation className="h-5 w-5" />,
    },
    {
      id: 3,
      type: "Réservation Véhicule",
      from: "Agence Châtelet",
      to: "Retour Agence Châtelet",
      date: "2024-12-30",
      time: "10:00",
      status: "confirmée",
      price: "85€/jour",
      icon: <Car className="h-5 w-5" />,
    },
  ];

  const notifications = [
    {
      id: 1,
      title: "Confirmation de réservation",
      message: "Votre navette aéroport est confirmée pour le 25/12",
      time: "Il y a 2h",
      unread: true,
    },
    {
      id: 2,
      title: "Rappel de voyage",
      message: "N'oubliez pas votre transfert Lyon demain à 9h",
      time: "Il y a 1 jour",
      unread: false,
    },
  ];

  const menuItems = [
    {
      title: "Accueil",
      icon: <div className="w-4 h-4 rounded bg-pink-600" />,
      key: "dashboard",
    },
    {
      title: "Mes Réservations",
      icon: <Calendar className="h-4 w-4" />,
      key: "reservations",
    },
    {
      title: "Notifications",
      icon: <Bell className="h-4 w-4" />,
      key: "notifications",
      badge: notifications.filter((n) => n.unread).length,
    },
  ];

  const profileMenuItems = [
    {
      title: "Mon Profil",
      icon: <User className="h-4 w-4" />,
      key: "profile",
    },
    {
      title: "Changer mot de passe",
      icon: <Settings className="h-4 w-4" />,
      key: "password",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmée":
        return "bg-green-100 text-green-800";
      case "en attente":
        return "bg-yellow-100 text-yellow-800";
      case "annulée":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Bienvenue, Fatou Seye
              </h1>
              <p className="text-muted-foreground">
                Voici un aperçu de votre compte My Subito
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Réservations Actives
                  </CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {
                      reservations.filter((r) => r.status === "confirmée")
                        .length
                    }
                  </div>
                  <p className="text-xs text-muted-foreground">+2 ce mois-ci</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Dépenses
                  </CardTitle>
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">250€</div>
                  <p className="text-xs text-muted-foreground">Ce mois-ci</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Voyages Complétés
                  </CardTitle>
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">Cette année</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Note Moyenne
                  </CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.8</div>
                  <p className="text-xs text-muted-foreground">
                    Excellent service
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Mes Réservations</CardTitle>
                  <CardDescription>Vos voyages avec My Subito</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-pink-600 border-pink-600 hover:bg-pink-50 hover:text-pink-800"
                  onClick={() => setActiveTab("reservations")}
                >
                  Voir toutes
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reservations.slice(0, 2).map((reservation) => (
                    <div
                      key={reservation.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">{reservation.icon}</div>
                        <div>
                          <p className="font-medium">{reservation.type}</p>
                          <p className="text-sm text-muted-foreground">
                            {reservation.from} → {reservation.to}
                          </p>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>{reservation.date}</span>
                            <Clock className="h-3 w-3" />
                            <span>{reservation.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(reservation.status)}>
                          {reservation.status}
                        </Badge>
                        <p className="text-sm font-medium mt-1">
                          {reservation.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "reservations":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Mes Réservations
              </h1>
              <p className="text-muted-foreground">
                Gérez toutes vos réservations My Subito
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Mes Dernières Réservations</CardTitle>
                <CardDescription>
                  Vos 2 dernières réservations effectuées
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reservations
                    .slice(-2)
                    .reverse()
                    .map((reservation) => (
                      <div
                        key={reservation.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="flex-shrink-0">
                            {reservation.icon}
                          </div>
                          <div>
                            <h3 className="font-semibold">
                              {reservation.type}
                            </h3>
                            <p className="text-muted-foreground">
                              {reservation.from} → {reservation.to}
                            </p>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-2">
                              <div className="flex items-center space-x-1">
                                <Calendar className="h-3 w-3" />
                                <span>{reservation.date}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>{reservation.time}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right space-y-2">
                          <Badge className={getStatusColor(reservation.status)}>
                            {reservation.status}
                          </Badge>
                          <p className="text-lg font-bold">
                            {reservation.price}
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-pink-600 border-pink-600 hover:bg-pink-50"
                          >
                            Voir détails
                            <ChevronRight className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Toutes les réservations</h2>
              {reservations.map((reservation) => (
                <Card key={reservation.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">{reservation.icon}</div>
                        <div>
                          <h3 className="font-semibold">{reservation.type}</h3>
                          <p className="text-muted-foreground">
                            {reservation.from} → {reservation.to}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-2">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>{reservation.date}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{reservation.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right space-y-2">
                        <Badge className={getStatusColor(reservation.status)}>
                          {reservation.status}
                        </Badge>
                        <p className="text-lg font-bold">{reservation.price}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-pink-600 border-pink-600 hover:bg-pink-50"
                        >
                          Voir détails
                          <ChevronRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Notifications
              </h1>
              <p className="text-muted-foreground">
                Restez informé de vos réservations
              </p>
            </div>

            <div className="space-y-4">
              {notifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={
                    notification.unread ? "border-l-4 border-l-pink-600" : ""
                  }
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <Bell
                          className={`h-5 w-5 mt-0.5 ${notification.unread ? "text-pink-600" : "text-muted-foreground"}`}
                        />
                        <div>
                          <h3 className="font-semibold">
                            {notification.title}
                          </h3>
                          <p className="text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">
                          {notification.time}
                        </p>
                        {notification.unread && (
                          <div className="w-2 h-2 bg-pink-600 rounded-full mt-2 ml-auto" />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case "profile":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Mon Profil</h1>
              <p className="text-muted-foreground">
                Gérez vos informations personnelles
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Informations Personnelles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src="/placeholder-avatar.jpg" />
                    <AvatarFallback>FS</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold">Fatou Seye</h3>
                    <p className="text-muted-foreground">Client Premium</p>
                    <p className="text-sm text-muted-foreground">
                      Membre depuis janvier 2024
                    </p>
                  </div>
                </div>
                <Separator />
                <div className="grid gap-4">
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <p className="text-muted-foreground">
                      fatouseyefass@email.com
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Téléphone</label>
                    <p className="text-muted-foreground">+2210000000</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Adresse</label>
                    <p className="text-muted-foreground">Dakar, Sénégal</p>
                  </div>
                </div>
                <Button className="bg-pink-600 hover:bg-pink-800">
                  Modifier les informations
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      case "password":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Changer mot de passe
              </h1>
              <p className="text-muted-foreground">
                Mettez à jour votre mot de passe pour sécuriser votre compte
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Nouveau mot de passe</CardTitle>
                <CardDescription>
                  Votre mot de passe doit contenir au moins 8 caractères
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="current" className="text-sm font-medium">
                    Mot de passe actuel
                  </label>
                  <input
                    id="current"
                    type="password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="new" className="text-sm font-medium">
                    Nouveau mot de passe
                  </label>
                  <input
                    id="new"
                    type="password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="confirm" className="text-sm font-medium">
                    Confirmer le nouveau mot de passe
                  </label>
                  <input
                    id="confirm"
                    type="password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                  />
                </div>
                <Button className="bg-pink-600 hover:bg-pink-800">
                  Mettre à jour le mot de passe
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar>
          <SidebarHeader className="border-b">
            <div className="flex items-center space-x-2 px-2 py-2">
              <Image
                src="/assets/logo/logo_subito.png"
                alt="My Subito Logo"
                className="w-20 h-14 object-contain"
                width={100}
                height={100}
              />

              <div>
                <h2 className="text-lg font-bold text-pink-600">My Subito</h2>
                <p className="text-xs text-muted-foreground">Espace Client</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-2">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton
                    isActive={activeTab === item.key}
                    onClick={() => setActiveTab(item.key)}
                    className="w-full justify-start"
                  >
                    {item.icon}
                    <span>{item.title}</span>
                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className="ml-auto bg-pink-600 text-white hover:bg-pink-800"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>

            <Separator className="my-4" />

            <SidebarMenu>
              {profileMenuItems.map((item) => (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton
                    isActive={activeTab === item.key}
                    onClick={() => setActiveTab(item.key)}
                    className="w-full justify-start"
                  >
                    {item.icon}
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>

          <SidebarFooter className="border-t p-2">
            <div className="flex items-center space-x-3 p-2">
              <Avatar>
                <AvatarImage src="/placeholder-avatar.jpg" />
                <AvatarFallback>FS</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Fatou Seye</p>
                <p className="text-xs text-muted-foreground truncate">
                  fatouseyefass@email.com
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              className="w-full justify-start text-pink-600 hover:text-red-700 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              <span>Se déconnecter</span>
            </Button>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 items-center justify-between px-4">
              <div className="flex items-center space-x-4">
                <SidebarTrigger className="mr-4" />
                <div className="font-semibold">Dashboard Client</div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-pink-600 hover:text-pink-800 hover:bg-pink-50"
                onClick={() => window.open("/", "_blank")}
              >
                <Home className="h-4 w-4 mr-2" />
                Retour au site
              </Button>
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            <div className="container mx-auto p-6">{renderContent()}</div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  return <ClientDashboard />;
}
