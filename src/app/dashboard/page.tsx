"use client";
import { useState, useEffect } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
  Calendar,
  MapPin,
  Clock,
  Settings,
  LogOut,
  Plane,
  Navigation,
  CreditCard,
  Star,
  ChevronRight,
  Home,
  Download,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Car,
  Badge,
} from "lucide-react";
// import { ImageWithFallback } from '@/components/figma/ImageWithFallback';

import { authService } from "@/lib/auth-service";
import { User } from "@/lib/api";
import { Booking } from "@/lib/bookingsService";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { Separator } from "@radix-ui/react-separator";
import { useRouter } from "next/navigation";

// Interface étendue pour les réservations du dashboard
interface DashboardBooking extends Omit<Booking, "totalPrice"> {
  type?: string;
  from?: string;
  to?: string;
  isOneWay?: boolean;
  icon?: React.ReactNode;
  totalPrice?: string | number;
  villeDepart?: { name: string };
  villeArrivee?: { name: string };
}

function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState<User | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedUser, setEditedUser] = useState<User | null>(null);
  const [profileUpdateSuccess, setProfileUpdateSuccess] = useState(false);
  const [selectedReservation, setSelectedReservation] =
    useState<Booking | null>(null);

  // États pour le changement de mot de passe
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // États pour les réservations
  const [reservations, setReservations] = useState<DashboardBooking[]>([]);
  const [loadingReservations, setLoadingReservations] = useState(true);
  const [reservationsError, setReservationsError] = useState<string | null>(
    null
  );

  const router = useRouter();

  useEffect(() => {
    console.log("Dashboard useEffect - Vérification de l'authentification");
    
    // Vérifier le token dans localStorage
    const token = localStorage.getItem("access_token");
    const userStr = localStorage.getItem("user");
    
    console.log("Token présent:", !!token);
    console.log("User présent:", !!userStr);
    console.log("authService.isAuthenticated():", authService.isAuthenticated());
    
    // Vérifier si l'utilisateur est connecté
    if (!authService.isAuthenticated()) {
      console.log("Utilisateur non authentifié - redirection vers login");
      router.push("/login");
      return;
    }

    // Récupérer les données de l'utilisateur connecté
    const currentUser = authService.getCurrentUser();
    console.log("Utilisateur récupéré:", currentUser);
    
    if (currentUser) {
      setUser(currentUser as unknown as User);
      console.log("Utilisateur défini dans le state");
    } else {
      // Si pas d'utilisateur dans le localStorage, rediriger vers login
      console.log("Pas d'utilisateur dans localStorage - redirection vers login");
      router.push("/login");
      return;
    }

    // Écouter l'événement de déconnexion
    const handleAuthLogout = () => {
      console.log("Événement de déconnexion reçu");
      router.push("/login");
    };

    window.addEventListener("auth:logout", handleAuthLogout);

    return () => {
      window.removeEventListener("auth:logout", handleAuthLogout);
    };
  }, [router]);

  // Fonction pour récupérer les réservations depuis l'API
  const fetchReservations = async () => {
    try {
      setLoadingReservations(true);
      setReservationsError(null);

      // Vérification d'authentification
      if (!authService.isAuthenticated()) {
        console.log("Utilisateur non authentifié");
        router.push("/login");
        return;
      }

      // Récupération du token
      const token = authService.getAccessToken();
      if (!token) {
        throw new Error("Token d'authentification manquant");
      }

      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/v1";
      console.log("Tentative de récupération des réservations depuis:", `${API_BASE_URL}/bookings/customer`);

      const response = await fetch(`${API_BASE_URL}/bookings/customer`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          // Token expiré ou invalide
          authService.logout();
          router.push("/login");
          return;
        }
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("Réponse API réservations complète:", data);

      // Vérifier différentes structures de réponse possibles
      let reservationsList = [];
      
      if (Array.isArray(data)) {
        // Si la réponse est directement un tableau
        reservationsList = data;
      } else if (data.data && Array.isArray(data.data)) {
        // Si la réponse a une propriété data qui est un tableau
        reservationsList = data.data;
      } else if (data.data && data.data.list && Array.isArray(data.data.list)) {
        // Si la réponse a une structure data -> list
        reservationsList = data.data.list;
      } else if (data.data && data.data.reservations && Array.isArray(data.data.reservations)) {
        // Si la réponse a une structure data -> reservations
        reservationsList = data.data.reservations;
      } else {
        console.error("Format de réponse inconnu:", data);
        throw new Error("Format de réponse inattendu de l'API");
      }

      console.log("Nombre de réservations trouvées:", reservationsList.length);
      
      // Transformer les données pour correspondre à l'interface DashboardBooking
      const transformedReservations = reservationsList.map((booking: any) => {
        // Déterminer le type de service
        let serviceType = "";
        let from = "";
        let to = "";
        
        if (booking.serviceType === "airport_shuttle" && booking.airportShuttle) {
          serviceType = "Navette Aéroport";
          from = booking.airportShuttle.trajetAeroport?.villeDepart?.name || "Non spécifié";
          to = booking.airportShuttle.trajetAeroport?.villeArrivee?.name || "Non spécifié";
        } else if (booking.serviceType === "intercity" && booking.interCityBooking) {
          serviceType = "Transfert Inter-ville";
          from = booking.interCityBooking.trajetInterVille?.villeDepart?.name || "Non spécifié";
          to = booking.interCityBooking.trajetInterVille?.villeArrivee?.name || "Non spécifié";
        } else {
          serviceType = booking.serviceType || "Service inconnu";
          from = booking.from || "Non spécifié";
          to = booking.to || "Non spécifié";
        }

        return {
          id: booking.id,
          bookingCode: booking.bookingCode,
          serviceType: booking.serviceType,
          type: serviceType,
          clientName: booking.clientName || `${user?.prenom} ${user?.nom}`,
          clientEmail: booking.clientEmail || user?.email,
          clientPhone: booking.clientPhone || user?.telephone,
          pickupDate: booking.pickupDate,
          pickupTime: booking.pickupTime,
          status: booking.status,
          totalPrice: `${booking.totalPrice || 0} FCFA`,
          isOneWay: booking.isOneWay || true,
          passengers: booking.passengers || 1,
          paymentMethod: booking.paymentMethod || "cash",
          from: from,
          to: to,
          icon: booking.serviceType === "airport_shuttle" ? 
                <Plane className="h-5 w-5" /> : 
                <Car className="h-5 w-5" />,
          // Conserver les données originales
          airportShuttle: booking.airportShuttle,
          interCityBooking: booking.interCityBooking
        };
      });

      setReservations(transformedReservations);
    } catch (error) {
      console.error("Erreur lors de la récupération des réservations:", error);
      setReservationsError(
        error instanceof Error ? error.message : "Une erreur est survenue lors du chargement des réservations"
      );
    } finally {
      setLoadingReservations(false);
    }
  };

  // Charger les réservations au montage du composant
  useEffect(() => {
    if (user) {
      fetchReservations();
    }
  }, [user]);

  // Calculer les statistiques réelles à partir des données des réservations
  const calculateStats = () => {
    // Réservations actives (confirmées et en attente)
    const activeReservations = reservations.filter(
      (r) => r.status === "confirmed" || r.status === "pending"
    ).length;

    // Voyages complétés
    const completedTrips = reservations.filter(
      (r) => r.status === "completed"
    ).length;

    // Total des dépenses (extraire les nombres des prix)
    const totalExpenses = reservations
      .filter((r) => r.status === "completed")
      .reduce((total, reservation) => {
        // Gérer le cas où totalPrice peut être un string ou un number
        let priceNumber = 0;
        if (typeof reservation.totalPrice === "string") {
          priceNumber = parseInt(reservation.totalPrice.replace(/[^0-9]/g, ""));
        } else if (typeof reservation.totalPrice === "number") {
          priceNumber = reservation.totalPrice;
        }
        return total + (isNaN(priceNumber) ? 0 : priceNumber);
      }, 0);

    // Calculer la note moyenne (simulation basée sur les réservations complétées)
    const averageRating =
      completedTrips > 0 ? (4.5 + completedTrips * 0.1).toFixed(1) : "4.8";

    return {
      activeReservations,
      completedTrips,
      totalExpenses,
      averageRating: parseFloat(averageRating) > 5 ? "5.0" : averageRating,
    };
  };

  const stats = calculateStats();

  const [filterType, setFilterType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // Filtrage amélioré
  const filteredReservations = reservations.filter((r) => {
    const matchesType = !filterType || r.type === filterType || r.serviceType === filterType;
    const matchesStatus = !filterStatus || r.status === filterStatus;
    return matchesType && matchesStatus;
  });
  
  // Réinitialiser la page quand les filtres changent
  useEffect(() => {
    setCurrentPage(1);
  }, [filterType, filterStatus]);

  // Pagination
  const totalPages = Math.ceil(filteredReservations.length / pageSize);
  const paginatedReservations = filteredReservations.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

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
    /* {
      title: "Notifications",
      icon: <Bell className="h-4 w-4" />,
      key: "notifications",
      badge: notifications.filter(n => n.unread).length
    } */
  ];

  const profileMenuItems = [
    {
      title: "Mon Profil",
      icon: <Bell className="h-4 w-4" />,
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
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmée";
      case "pending":
        return "En attente";
      case "cancelled":
        return "Annulée";
      case "completed":
        return "Terminée";
      default:
        return status;
    }
  };

  const handleLogout = () => {
    authService.logout();
    router.push("/");
  };

  const handleEditProfile = () => {
    setIsEditingProfile(true);
    setEditedUser(user);
  };

  const handleCancelEdit = () => {
    setIsEditingProfile(false);
    setEditedUser(null);
  };

  // Fonction pour formater la date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR");
  };

  const handleSaveProfile = () => {
    if (editedUser) {
      // Ici vous pouvez ajouter la logique pour sauvegarder les modifications
      // Par exemple, un appel API pour mettre à jour le profil
      setUser(editedUser);

      // Mise à jour dans le localStorage (si authService.updateUser existe)
      // authService.updateUser(editedUser);

      // Pour l'instant, on simule la sauvegarde en localStorage
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const updatedUsers = users.map((u: User) =>
        u.id === editedUser.id ? editedUser : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      localStorage.setItem("currentUser", JSON.stringify(editedUser));

      setIsEditingProfile(false);
      setEditedUser(null);
      setProfileUpdateSuccess(true);

      // Masquer le message de succès après 3 secondes
      setTimeout(() => {
        setProfileUpdateSuccess(false);
      }, 3000);
    }
  };

  const handleInputChange = (field: keyof User, value: string) => {
    if (editedUser) {
      setEditedUser({
        ...editedUser,
        [field]: value,
      });
    }
  };

  const handlePasswordChange = async () => {
    // Réinitialiser les messages
    setPasswordError("");
    setPasswordSuccess(false);

    // Validation
    if (!newPassword || !confirmPassword) {
      setPasswordError("Veuillez remplir tous les champs");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Le mot de passe doit contenir au moins 8 caractères");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Les mots de passe ne correspondent pas");
      return;
    }

    setIsChangingPassword(true);

    try {
      // Utiliser la nouvelle méthode resetPassword
      const response = await authService.resetPassword(newPassword);

      if (response.status === 200) {
        setPasswordSuccess(true);
        setNewPassword("");
        setConfirmPassword("");

        setTimeout(() => {
          setPasswordSuccess(false);
        }, 5000);
      } else {
        setPasswordError(
          response.message || "Erreur lors du changement de mot de passe"
        );
      }
    } catch (error: any) {
      console.error("Erreur lors du changement de mot de passe:", error);
      setPasswordError(
        error.message || "Une erreur est survenue. Veuillez réessayer."
      );
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleViewReservationDetails = (reservation: Booking) => {
    setSelectedReservation(reservation);
    setActiveTab("reservation_detail");
  };

  // Fonction pour convertir un nombre en lettres en français
  const convertToWords = (num: number): string => {
    const units = [
      "",
      "un",
      "deux",
      "trois",
      "quatre",
      "cinq",
      "six",
      "sept",
      "huit",
      "neuf",
    ];
    const teens = [
      "dix",
      "onze",
      "douze",
      "treize",
      "quatorze",
      "quinze",
      "seize",
      "dix-sept",
      "dix-huit",
      "dix-neuf",
    ];
    const tens = [
      "",
      "",
      "vingt",
      "trente",
      "quarante",
      "cinquante",
      "soixante",
      "soixante-dix",
      "quatre-vingt",
      "quatre-vingt-dix",
    ];

    if (num === 0) return "zéro";

    if (num < 10) return units[num];

    if (num < 20) return teens[num - 10];

    if (num < 100) {
      const ten = Math.floor(num / 10);
      const unit = num % 10;
      if (ten === 7 || ten === 9) {
        return tens[ten - 1] + "-" + teens[unit];
      }
      return tens[ten] + (unit > 0 ? "-" + units[unit] : "");
    }

    if (num < 1000) {
      const hundred = Math.floor(num / 100);
      const remainder = num % 100;
      return (
        (hundred > 1 ? units[hundred] + " " : "") +
        "cent" +
        (hundred > 1 && remainder === 0 ? "s" : "") +
        (remainder > 0 ? " " + convertToWords(remainder) : "")
      );
    }

    if (num < 1000000) {
      const thousand = Math.floor(num / 1000);
      const remainder = num % 1000;
      return (
        (thousand > 1 ? convertToWords(thousand) + " " : "") +
        "mille" +
        (remainder > 0 ? " " + convertToWords(remainder) : "")
      );
    }

    return num.toString();
  };

  const handleDownloadReceipt = () => {
    if (!selectedReservation) return;

    // Générer un numéro de reçu unique
    const receiptNumber = `BU${new Date().getFullYear()}${selectedReservation.bookingCode.slice(-4)}`;
    const currentDate = new Date().toLocaleDateString("fr-FR");

    // Calculer les suppléments
    const supplements = [];
    let totalSupplements = 0;

    if (
      selectedReservation.serviceType === "airport_shuttle" &&
      selectedReservation.airportShuttle
    ) {
      const shuttle = selectedReservation.airportShuttle;
      const prices = shuttle.trajetAeroport;

      // Prix de base
      // const basePrice = shuttle.isOneWay
      //   ? prices.prixAllerSimple
      //   : prices.prixAllerRetour;

      // Suppléments aller
      if (shuttle.siegeBebes > 0) {
        const prixSiege = prices?.prixSiegeBebe || 0 * shuttle.siegeBebes;
        supplements.push({
          name: `Siège bébé (${shuttle.siegeBebes})`,
          price: prixSiege,
          type: "aller",
        });
        totalSupplements += prixSiege;
      }

      if (shuttle.animalDeCompagnie) {
        supplements.push({
          name: "Animal de compagnie",
          price: prices?.prixAnimalCompagnie || 0,
          type: "aller",
        });
        totalSupplements += prices?.prixAnimalCompagnie || 0;
      }

      if (shuttle.adresseSupplement && Number(shuttle.adresseSupplement) > 0) {
        const prixAdresse =
          prices?.prixAdresseSupplementaire ||
          0 * Number(shuttle.adresseSupplement);
        supplements.push({
          name: `Adresse supplémentaire (${shuttle.adresseSupplement})`,
          price: prixAdresse,
          type: "aller",
        });
        totalSupplements += prixAdresse;
      }

      // Suppléments retour
      if (!shuttle.isOneWay) {
        if (shuttle.siegeBebesRetour > 0) {
          const prixSiege =
            prices?.prixSiegeBebe || 0 * shuttle.siegeBebesRetour;
          supplements.push({
            name: `Siège bébé retour (${shuttle.siegeBebesRetour})`,
            price: prixSiege,
            type: "retour",
          });
          totalSupplements += prixSiege;
        }

        if (shuttle.animalDeCompagnieRetour) {
          supplements.push({
            name: "Animal de compagnie retour",
            price: prices.prixAnimalCompagnie,
            type: "retour",
          });
          totalSupplements += prices?.prixAnimalCompagnie || 0;
        }

        if (
          shuttle.adresseSupplementRetour &&
          Number(shuttle.adresseSupplement) > 0
        ) {
          const prixAdresse =
            prices.prixAdresseSupplementaire *
            Number(shuttle.adresseSupplement);
          supplements.push({
            name: `Adresse supplémentaire retour (${shuttle.adresseSupplementRetour})`,
            price: prixAdresse,
            type: "retour",
          });
          totalSupplements += prixAdresse;
        }
      }
    }

    // Créer le HTML pour le reçu PDF optimisé pour une page
    const receiptHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        @page {
          size: A4;
          margin: 5mm;
        }
        
        body {
          font-family: Arial, sans-serif;
          background: white;
          color: #333;
          line-height: 1.2;
          font-size: 10px;
        }
        
        .receipt-container {
          width: 100%;
          height: 100vh;
          padding: 10px;
          display: flex;
          flex-direction: column;
        }
        
        /* En-tête ultra compact */
        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 10px;
        }
        
        .logo-section {
          flex: 1;
        }
        
        .logo-img {
          width: 80px;
          height: auto;
          margin-bottom: 5px;
        }
        
        .company-info {
          font-size: 8px;
          color: #666;
          line-height: 1.2;
        }
        
        .company-info div {
          margin-bottom: 1px;
        }
        
        .company-name {
          font-weight: bold;
          font-size: 10px;
          color: #333;
          margin-bottom: 3px;
        }
        
        .receipt-title {
          font-size: 20px;
          font-weight: normal;
          color: #333;
          text-align: right;
          margin-bottom: 5px;
        }
        
        /* Informations du reçu */
        .receipt-info {
          text-align: right;
          margin-bottom: 5px;
          font-size: 9px;
        }
        
        .receipt-info div {
          margin-bottom: 1px;
        }
        
        /* Informations client */
        .client-info {
          text-align: right;
          margin-bottom: 10px;
          font-size: 9px;
          line-height: 1.3;
        }
        
        .client-name {
          font-weight: bold;
          font-size: 11px;
          color: #333;
          margin-bottom: 2px;
        }
        
        /* Tableau ultra compact */
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 10px;
          font-size: 9px;
        }
        
        thead {
          background: linear-gradient(to right, #f24c74, #f67773);
          color: white;
        }
        
        th {
          padding: 5px 3px;
          text-align: left;
          font-weight: normal;
          font-size: 9px;
        }
        
        th:first-child {
          width: 25px;
        }
        
        th:last-child {
          text-align: right;
        }
        
        td {
          padding: 4px 3px;
          border-bottom: 1px solid #f0f0f0;
          font-size: 9px;
        }
        
        td:last-child {
          text-align: right;
          font-weight: bold;
        }
        
        .service-type {
          color: #ec4899;
          font-size: 8px;
        }
        
        .supplement-row {
          font-size: 8px;
          color: #666;
        }
        
        .supplement-row td {
          padding: 2px 3px;
        }
        
        /* Totaux compacts */
        .totals {
          margin-left: auto;
          width: 200px;
          margin-bottom: 10px;
        }
        
        .total-row {
          display: flex;
          justify-content: space-between;
          padding: 3px 0;
          font-size: 9px;
        }
        
        .total-row.final {
          border-top: 1px solid #333;
          padding-top: 5px;
          font-weight: bold;
          font-size: 10px;
        }
        
        /* Zone signature et footer */
        .bottom-section {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        /* Footer compact */
        .footer {
          text-align: center;
          padding-top: 5px;
          font-size: 9px;
          color: #666;
          border-top: 1px solid #e0e0e0;
          line-height: 1.3;
        }
        
        .footer strong {
          color: #333;
        }
        
        /* Signature compacte */
        .signature-section {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }
        
        .signature-left {
          flex: 1;
        }
        
        .signature-title {
          font-weight: bold;
          margin-bottom: 10px;
          font-size: 9px;
        }
        
        .stamp-img {
          width: 70px;
          height: auto;
        }
        
        /* Pour forcer tout sur une page */
        @media print {
          body {
            margin: 0;
          }
          
          .receipt-container {
            padding: 0;
            height: 297mm;
            width: 210mm;
            page-break-after: avoid;
          }
        }
      </style>
    </head>
    <body>
      <div class="receipt-container">
        <div class="header">
          <div class="logo-section">
            <img src="/assets/logo/logo_subito.png" alt="MySubito Logo" class="logo-img" />
            <div class="company-info">
              <div class="company-name">SUBITO INTERNATIONAL SUARL</div>
              <div>Scat Urbam, Immeuble prestige deco</div>
              <div><strong>Tel:</strong> (+221) 78 136 36 35 | <strong>Email:</strong> contact@mysubito.net</div>
              <div><strong>NINEA:</strong> 006939849v2 | <strong>RC:</strong> SN.DKR.2018.B20187</div>
              <div><strong>Compte BICIS:</strong> SN010 01423 007727000051 26</div>
            </div>
          </div>
          
          <div>
            <h1 class="receipt-title">REÇU</h1>
            <div class="receipt-info">
              <div><strong>ID:</strong> ${receiptNumber}</div>
              <div><strong>Date:</strong> ${currentDate}</div>
            </div>
            
            <div class="client-info">
              <div class="client-name">${selectedReservation.clientName || `${user?.prenom} ${user?.nom}`}</div>
              <div>${selectedReservation.clientAddress || `${user?.adresse}`}</div>
              <div>${selectedReservation.clientPhone || user?.telephone}</div>
            </div>
          </div>
        </div>
        
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Designation</th>
              <th>Service</th>
              <th>Date</th>
              <th>Montant HT</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>01</td>
              <td>
                ${
                  selectedReservation.airportShuttle?.isOneWay ||
                  selectedReservation.serviceType === "intercity"
                    ? `${selectedReservation.airportShuttle?.trajetAeroport?.villeDepart?.name} ➜ ${selectedReservation.airportShuttle?.trajetAeroport?.villeArrivee?.name}`
                    : `${selectedReservation.airportShuttle?.trajetAeroport?.villeDepart?.name} ⟷ ${selectedReservation.airportShuttle?.trajetAeroport?.villeArrivee?.name}`
                }
              </td>
              <td>
                <div class="service-type">
                  ${
                    selectedReservation.serviceType === "airport_shuttle"
                      ? "Transfert aéroport"
                      : selectedReservation.serviceType === "intercity"
                        ? "Transfert inter-villes"
                        : "Location de véhicule"
                  }
                  ${!selectedReservation.airportShuttle?.isOneWay && selectedReservation.serviceType === "airport_shuttle" ? " (A/R)" : ""}
                </div>
              </td>
              <td>${new Date(selectedReservation.pickupDate).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" })}</td>
              <td>
                ${
                  selectedReservation.airportShuttle
                    ? (selectedReservation.airportShuttle?.isOneWay
                        ? selectedReservation.airportShuttle.trajetAeroport
                            .prixAllerSimple
                        : selectedReservation.airportShuttle.trajetAeroport
                            .prixAllerRetour) + " FCFA"
                    : selectedReservation.interCityBooking
                      ? selectedReservation.interCityBooking.trajetInterVille
                          .prixAllerSimple + " FCFA"
                      : selectedReservation.totalPrice
                }
              </td>
            </tr>
            ${supplements
              .map(
                (supp, _index) => `
            <tr class="supplement-row">
              <td></td>
              <td colspan="3">└─ ${supp.name}</td>
              <td>${supp.price} FCFA</td>
            </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
        
        <div class="totals">
          ${
            supplements.length > 0
              ? `
          <div class="total-row">
            <span>Sous-total</span>
            <span>
              ${
                selectedReservation.airportShuttle
                  ? (selectedReservation.airportShuttle?.isOneWay
                      ? selectedReservation.airportShuttle.trajetAeroport
                          .prixAllerSimple
                      : selectedReservation.airportShuttle.trajetAeroport
                          .prixAllerRetour) + " FCFA"
                  : selectedReservation.interCityBooking
                    ? selectedReservation.interCityBooking.trajetInterVille
                        .prixAllerSimple + " FCFA"
                    : selectedReservation.totalPrice
              }
            </span>
          </div>
          <div class="total-row">
            <span>Suppléments</span>
            <span>${totalSupplements} FCFA</span>
          </div>
          `
              : ""
          }
          <div class="total-row final">
            <span>Total HT</span>
            <span>${selectedReservation.totalPrice}</span>
          </div>
          <div class="total-row final">
            <span>Total TTC</span>
            <span>${selectedReservation.totalPrice}</span>
          </div>
        </div>
        
        <div class="bottom-section">
          <div class="footer">
            Arrêtée ce reçu à la somme de : <strong>${convertToWords(Number(selectedReservation.totalPrice.toString().replace(/[^0-9]/g, "")))} francs CFA (${selectedReservation.totalPrice})</strong>
          </div>
          
          <div class="signature-section">
            <div class="signature-left">
              <div class="signature-title">L'équipe Commerciale</div>
              <img src="/assets/images/tampon.jpg" alt="Tampon Subito" class="stamp-img" />
            </div>
          </div>
        </div>
      </div>
    </body>
    </html>
    `;

    // Ouvrir dans une nouvelle fenêtre pour l'impression/téléchargement PDF
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(receiptHTML);
      printWindow.document.close();

      // Attendre que le contenu soit chargé puis lancer l'impression
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  };

  // Si l'utilisateur n'est pas encore chargé, afficher un loader
  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Bienvenue,{" "}
                {user ? `${user.prenom} ${user.nom}` : "Chargement..."}
              </h1>
              <p className="text-muted-foreground">
                Voici un aperçu de votre compte MySubito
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
                    {stats.activeReservations}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Confirmées et en attente
                  </p>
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
                  <div className="text-2xl font-bold">
                    {stats.totalExpenses.toLocaleString()} FCFA
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Toutes réservations complétes
                  </p>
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
                  <div className="text-2xl font-bold">
                    {stats.completedTrips}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Voyages terminés
                  </p>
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
                  <div className="text-2xl font-bold">
                    {stats.averageRating}
                  </div>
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
                  <CardDescription>Vos voyages avec MySubito</CardDescription>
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
                            <span>{formatDate(reservation.pickupDate)}</span>
                            <Clock className="h-3 w-3" />
                            <span>{reservation.pickupTime}</span>
                          </div>
                          {!reservation.isOneWay && reservation.returnDate && (
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              <span>Retour: {reservation.returnDate}</span>
                              <Clock className="h-3 w-3" />
                              <span>{reservation.returnTime}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <span
                          className={`${getStatusColor(reservation.status)} px-2 rounded-md`}
                        >
                          {getStatusLabel(reservation.status)}
                        </span>
                        <p className="text-sm font-medium mt-1">
                          {reservation.totalPrice}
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
            <div className="flex gap-10 justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Mes Réservations
                </h1>
                <p className="text-muted-foreground">
                  Gérez toutes vos réservations MySubito
                </p>
              </div>

              {/* Filtres améliorés */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Type de service</label>
                  <select
                    className="border rounded-md p-2 min-w-[200px] focus:outline-none focus:ring-2 focus:ring-pink-600"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="">Tous les types</option>
                    <option value="airport_shuttle">Navette Aéroport</option>
                    <option value="intercity">Transfert Inter-ville</option>
                  </select>
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">Statut</label>
                  <select
                    className="border rounded-md p-2 min-w-[150px] focus:outline-none focus:ring-2 focus:ring-pink-600"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="">Tous les statuts</option>
                    <option value="pending">En attente</option>
                    <option value="confirmed">Confirmée</option>
                    <option value="completed">Terminée</option>
                    <option value="cancelled">Annulée</option>
                  </select>
                </div>
                
                {(filterType || filterStatus) && (
                  <div className="flex items-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setFilterType("");
                        setFilterStatus("");
                      }}
                      className="text-pink-600 border-pink-600 hover:bg-pink-50"
                    >
                      Réinitialiser
                    </Button>
                  </div>
                )}
              </div>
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
                  {loadingReservations ? (
                     <div className="flex items-center justify-center p-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600"></div>
                        <span className="ml-2">Chargement des réservations...</span>
                      </div>
                    ) : reservations.length === 0 ? (
                      <div className="text-center p-8">
                        <p className="text-muted-foreground mb-4">Aucune réservation trouvée.</p>
                        <Button 
                          className="bg-pink-600 hover:bg-pink-800"
                          onClick={() => window.location.href = '/inter_villes/reservation'}
                        >
                          Faire une première réservation
                        </Button>
                      </div>
                  ) : (
                    reservations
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
                                <span>{reservation.pickupDate}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>{reservation.pickupTime}</span>
                              </div>
                            </div>
                            {!reservation.isOneWay &&
                              reservation.returnDate && (
                                <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                                  <div className="flex items-center space-x-1">
                                    <Calendar className="h-3 w-3" />
                                    <span>
                                      Retour: {reservation.returnDate}
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Clock className="h-3 w-3" />
                                    <span>{reservation.returnTime}</span>
                                  </div>
                                </div>
                              )}
                          </div>
                        </div>
                        <div className="text-right space-y-2">
                          <span className={getStatusColor(reservation.status)}>
                            {getStatusLabel(reservation.status)}
                          </span>
                          <p className="text-lg font-bold">
                            {reservation.totalPrice}
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-pink-600 border-pink-600 hover:bg-pink-50"
                            onClick={() =>
                              handleViewReservationDetails(
                                reservation as unknown as Booking
                              )
                            }
                          >
                            Voir détails
                            <ChevronRight className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                      ))
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Toutes les réservations ({filteredReservations.length})</h2>
              {loadingReservations ? (
                <div className="flex items-center justify-center p-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600"></div>
                  <span className="ml-2">Chargement des réservations...</span>
                </div>
              ) : reservationsError ? (
                <div className="text-center p-4">
                  <p className="text-red-600 text-sm mb-2">{reservationsError}</p>
                  <Button onClick={fetchReservations} variant="outline" size="sm">
                    Réessayer
                  </Button>
                </div>

              ) : filteredReservations.length === 0 ? (
                <div className="text-center p-8">
                  <p className="text-muted-foreground">Aucune réservation trouvée avec ces filtres.</p>
                </div>
              ) : (
                paginatedReservations.map((reservation) => (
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
                                <span>{reservation.pickupDate}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>{reservation.pickupTime}</span>
                              </div>
                            </div>
                            {!reservation.isOneWay && reservation.returnDate && (
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                                <div className="flex items-center space-x-1">
                                  <Calendar className="h-3 w-3" />
                                  <span>Retour: {reservation.returnDate}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3" />
                                  <span>{reservation.returnTime}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-right space-y-2">
                          <span className={getStatusColor(reservation.status)}>
                            {getStatusLabel(reservation.status)}
                          </span>
                          <p className="text-lg font-bold">
                            {reservation.totalPrice}
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-pink-600 border-pink-600 hover:bg-pink-50"
                            onClick={() =>
                              handleViewReservationDetails(
                                reservation as unknown as Booking
                              )
                            }
                          >
                            Voir détails
                            <ChevronRight className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center space-x-2 mt-6">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Précédent
                  </Button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className={currentPage === page ? "bg-pink-600 hover:bg-pink-800" : ""}
                    >
                      {page}
                    </Button>
                  ))}
                  
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Suivant
                  </Button>
                </div>
              )}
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
                    className={`h-5 w-5 mt-0.5 ${
                      notification.unread ? "text-pink-600" : "text-muted-foreground"
                    }`}
                  />

                       <div>
                    <h3 className="font-semibold">{notification.title}</h3>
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
                {profileUpdateSuccess && (
                  <Alert className="mt-2 border-green-400 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-700">
                      Vos informations ont été mises à jour avec succès
                    </AlertDescription>
                  </Alert>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src="/placeholder-avatar.jpg" />
                    <AvatarFallback>
                      {user.prenom[0]}
                      {user.nom[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold">
                      {user.prenom} {user.nom}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Membre depuis{" "}
                      {new Date(user.createdAt).toLocaleDateString("fr-FR", {
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <Separator />
                <div className="grid gap-4">
                  <div>
                    <label className="text-sm font-medium">Prénom</label>
                    {isEditingProfile ? (
                      <input
                        type="text"
                        value={editedUser?.prenom || ""}
                        onChange={(e) =>
                          handleInputChange("prenom", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                      />
                    ) : (
                      <p className="text-muted-foreground">{user.prenom}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium">Nom</label>
                    {isEditingProfile ? (
                      <input
                        type="text"
                        value={editedUser?.nom || ""}
                        onChange={(e) =>
                          handleInputChange("nom", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                      />
                       ) : (
                      <p className="text-muted-foreground">{user.nom}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    {isEditingProfile ? (
                      <input
                        type="email"
                        value={editedUser?.email || ""}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                      />
                    ) : (
                      <p className="text-muted-foreground">{user.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium">Téléphone</label>
                    {isEditingProfile ? (
                      <input
                        type="tel"
                        value={editedUser?.telephone || ""}
                        onChange={(e) =>
                          handleInputChange("telephone", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                      />
                    ) : (
                      <p className="text-muted-foreground">{user.telephone}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium">Adresse</label>
                    {isEditingProfile ? (
                      <input
                        type="text"
                        value={editedUser?.adresse || ""}
                        onChange={(e) =>
                          handleInputChange("adresse", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                      />
                    ) : (
                      <p className="text-muted-foreground">{user.adresse}</p>
                    )}
                  </div>
                </div>
                <div className="flex space-x-2">
                  {isEditingProfile ? (
                    <>
                      <Button
                        className="bg-pink-600 hover:bg-pink-800"
                        onClick={handleSaveProfile}
                      >
                        Enregistrer
                      </Button>
                      <Button variant="outline" onClick={handleCancelEdit}>
                        Annuler
                      </Button>
                    </>
                  ) : (
                    <Button
                      className="bg-pink-600 hover:bg-pink-800"
                      onClick={handleEditProfile}
                    >
                      Modifier les informations
                    </Button>
                  )}
                </div>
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
                {passwordError && (
                  <Alert className="border-red-400 bg-red-50">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-700">
                      {passwordError}
                    </AlertDescription>
                  </Alert>
                )}

                {passwordSuccess && (
                  <Alert className="border-green-400 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-700">
                      Votre mot de passe a été modifié avec succès
                    </AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <label htmlFor="new" className="text-sm font-medium">
                    Nouveau mot de passe
                  </label>
                  <input
                    id="new"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                    placeholder="Entrez votre nouveau mot de passe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="confirm" className="text-sm font-medium">
                    Confirmer le nouveau mot de passe
                  </label>
                  <input
                    id="confirm"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
                    placeholder="Confirmez votre nouveau mot de passe"
                  />
                </div>
                <Button
                  className="bg-pink-600 hover:bg-pink-800 disabled:opacity-50"
                  onClick={handlePasswordChange}
                  disabled={isChangingPassword}
                >
                  {isChangingPassword
                    ? "Mise à jour en cours..."
                    : "Mettre à jour le mot de passe"}
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      case "reservation_detail":
        if (!selectedReservation) {
          setActiveTab("reservations");
          return null;
        }

        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Détails de la réservation
                </h1>
                <p className="text-muted-foreground">
                  Réservation {selectedReservation.bookingCode}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveTab("reservations");
                  setSelectedReservation(null);
                }}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour aux réservations
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Informations générales</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Type de service
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      {selectedReservation.serviceType === "airport_shuttle" ? (
                        <Plane className="h-4 w-4 text-muted-foreground" />
                      ) : selectedReservation.serviceType === "intercity" ? (
                        <Car className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Car className="h-4 w-4 text-muted-foreground" />
                      )}
                      <p className="font-medium">
                        {selectedReservation.serviceType}
                      </p>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Statut
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      {selectedReservation.status === "confirmed" && (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      )}
                      <span
                        className={getStatusColor(selectedReservation.status)}
                      >
                        {getStatusLabel(selectedReservation.status)}
                      </span>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Prix total
                    </p>
                    <p className="text-2xl font-bold text-pink-600 mt-1">
                      {selectedReservation.totalPrice}
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Nombre de passagers
                    </p>
                    <p className="font-medium mt-1">
                      {selectedReservation.passengers || 1} personne(s)
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Mode de paiement
                    </p>
                    <p className="font-medium mt-1">
                      {selectedReservation.paymentMethod === "cash"
                        ? "Espèces"
                        : "Carte bancaire"}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Détails du trajet</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {selectedReservation.airportShuttle?.isOneWay
                        ? "Aller simple"
                        : "Aller-retour"}
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Point de départ
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <p className="font-medium">
                        {selectedReservation.airportShuttle?.trajetAeroport?.villeDepart?.name || 
                        (selectedReservation as DashboardBooking).from || 
                        "Non spécifié"}
                      </p>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Destination
                    </p>
                    <p className="font-medium">
                      {selectedReservation.airportShuttle?.trajetAeroport?.villeArrivee?.name || 
                      (selectedReservation as DashboardBooking).to || 
                      "Non spécifié"}
                    </p>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Date aller
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <p className="font-medium">
                          {selectedReservation.pickupDate}
                        </p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Heure aller
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <p className="font-medium">
                          {selectedReservation.pickupTime}
                        </p>
                      </div>
                    </div>
                  </div>
                  {!selectedReservation.airportShuttle?.isOneWay &&
                    selectedReservation.returnDate && (
                      <>
                        <Separator />
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">
                              Date retour
                            </p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <p className="font-medium">
                                {selectedReservation.returnDate}
                              </p>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">
                              Heure retour
                            </p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <p className="font-medium">
                                {selectedReservation.returnTime}
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                </CardContent>
              </Card>
            </div>

            {((selectedReservation.airportShuttle &&
              selectedReservation.airportShuttle.trajetAeroport?.vehicule) ||
              (selectedReservation.interCityBooking &&
                selectedReservation.interCityBooking.trajetInterVille
                  ?.vehicule)) && (
              <Card>
                <CardHeader>
                  <CardTitle>Véhicule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Catégorie
                      </p>
                      <p className="font-medium">
                        {selectedReservation.airportShuttle?.trajetAeroport
                          ?.vehicule?.categorie ||
                          selectedReservation.interCityBooking?.trajetInterVille
                            ?.vehicule?.categorie}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {selectedReservation.airportShuttle && (
              <Card>
                <CardHeader>
                  <CardTitle>Options supplémentaires</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Aller :</h4>
                    <div className="space-y-2 ml-4">
                      {selectedReservation.airportShuttle.siegeBebes > 0 && (
                        <p className="text-sm">
                          • Siège bébé:{" "}
                          {selectedReservation.airportShuttle.siegeBebes}{" "}
                          siège(s)
                        </p>
                      )}
                      {selectedReservation.airportShuttle.animalDeCompagnie && (
                        <p className="text-sm">
                          • Animal de compagnie autorisé
                        </p>
                      )}
                      {selectedReservation.airportShuttle.adresseSupplement &&
                        Number(
                          selectedReservation.airportShuttle.adresseSupplement
                        ) > 0 && (
                          <p className="text-sm">
                            • Adresse supplémentaire:{" "}
                            {
                              selectedReservation.airportShuttle
                                .adresseSupplement
                            }{" "}
                            adresse(s)
                          </p>
                        )}
                    </div>

                    {!selectedReservation.airportShuttle?.isOneWay && (
                      <>
                        <h4 className="font-medium text-sm mt-4">Retour :</h4>
                        <div className="space-y-2 ml-4">
                          {selectedReservation.airportShuttle.siegeBebesRetour >
                            0 && (
                            <p className="text-sm">
                              • Siège bébé:{" "}
                              {
                                selectedReservation.airportShuttle
                                  .siegeBebesRetour
                              }{" "}
                              siège(s)
                            </p>
                          )}
                          {selectedReservation.airportShuttle
                            .animalDeCompagnieRetour && (
                            <p className="text-sm">
                              • Animal de compagnie autorisé
                            </p>
                          )}
                          {selectedReservation.airportShuttle
                            .adresseSupplementRetour &&
                            Number(
                              selectedReservation.airportShuttle
                                .adresseSupplementRetour
                            ) > 0 && (
                              <p className="text-sm">
                                • Adresse supplémentaire:{" "}
                                {
                                  selectedReservation.airportShuttle
                                    .adresseSupplementRetour
                                }{" "}
                                adresse(s)
                              </p>
                            )}
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {selectedReservation.status === "confirmed" && (
              <Card>
                <CardHeader>
                  <CardTitle>Documents</CardTitle>
                  <CardDescription>
                    Téléchargez vos documents de réservation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    className="bg-pink-600 hover:bg-pink-800"
                    onClick={handleDownloadReceipt}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Télécharger le reçu
                  </Button>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Informations importantes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {selectedReservation.status === "pending" && (
                  <p className="text-sm text-yellow-600 font-medium mt-4">
                    ⚠️ Cette réservation est en attente de confirmation. Vous
                    recevrez un email dès qu&apos;elle sera confirmée.
                  </p>
                )}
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
              <img
                src="/assets/logo/logo_subito.png"
                alt="MySubito Logo"
                className="w-20 h-14 object-contain"
                width={100}
                height={100}
              />

              <div>
                <h2 className="text-lg font-bold text-pink-600">MySubito</h2>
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
                    {/* {<item className="badge"></item> && (
                      <Badge variant="secondary" className="ml-auto bg-pink-600 text-white hover:bg-pink-800">
                        {item.badge}
                      </Badge>
                    )} */}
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
                <AvatarFallback>
                  {user.prenom[0]}
                  {user.nom[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {user.prenom} {user.nom}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              className="w-full justify-start text-pink-600 hover:text-red-700 hover:bg-red-50"
              onClick={handleLogout}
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
                onClick={() => (window.location.href = "/")}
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