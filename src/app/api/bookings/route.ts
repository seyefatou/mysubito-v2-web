import { NextRequest, NextResponse } from "next/server";

// Types pour les réservations (basés sur vos modèles Prisma)
interface Booking {
  id: number;
  bookingCode: string;
  serviceType: "airport_shuttle" | "rental" | "inter_city";
  customerId?: number;
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  clientAddress: string;
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  passengers: number;
  totalPrice: number;
  status:
    | "pending"
    | "confirmed"
    | "rejected"
    | "deleted"
    | "cancelled"
    | "completed";
  paymentStatus: "pending" | "paid" | "refunded";
  paymentMethod?: string;
  driverId?: number;
  createdAt: string;
  updatedAt: string;
  airportShuttle?: AirportShuttle;
  interCityBooking?: InterCityBooking;
}

interface Driver {
  id: number;
  prenom: string;
  nom: string;
  telephone: string;
  adresse: string;
  statut: string;
  role: string;
  createdAt: string;
}

interface AirportShuttle {
  id: number;
  bookingId: number;
  flightNumber?: string;
  serviceType: string;
  adresseSupplement?: number;
  siegeBebes: number;
  animalDeCompagnie: boolean;
  driverId?: number;
  driver?: Driver;
  smallBags: number;
  largeBags: number;
  specialRequests?: string;
}

interface InterCityBooking {
  id: number;
  bookingId: number;
  trajetInterVilleId: number;
  driverId?: number;
  driver?: Driver;
  smallBags: number;
  largeBags: number;
  typeCourse: "one_way" | "round_trip";
  isReturnTrip: boolean;
  siegeBebe: boolean;
  animalCompagnie: boolean;
  adresseSupplement: boolean;
  specialRequests?: string;
}

// Données fictives pour la démonstration (à remplacer par Prisma)
const mockDrivers: Driver[] = [
  {
    id: 1,
    prenom: "Amadou",
    nom: "Ba",
    telephone: "+221 77 111 22 33",
    adresse: "Dakar, Sénégal",
    statut: "ACTIVE",
    role: "chauffeur",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    prenom: "Fatou",
    nom: "Diop",
    telephone: "+221 77 444 55 66",
    adresse: "Saint-Louis, Sénégal",
    statut: "ACTIVE",
    role: "chauffeur",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 3,
    prenom: "Moussa",
    nom: "Sall",
    telephone: "+221 77 777 88 99",
    adresse: "Thiès, Sénégal",
    statut: "ACTIVE",
    role: "chauffeur",
    createdAt: "2024-01-01T00:00:00Z",
  },
];

const mockBookings: Booking[] = [
  {
    id: 1,
    bookingCode: "BK001",
    serviceType: "inter_city",
    customerId: 1,
    clientName: "Mamadou Diallo",
    clientEmail: "mamadou.diallo@email.com",
    clientPhone: "+221 77 123 45 67",
    clientAddress: "Rue de la Paix, Dakar",
    pickupDate: "2024-01-15",
    pickupTime: "08:00",
    pickupLocation: "Dakar → Saint-Louis",
    passengers: 3,
    totalPrice: 15000,
    status: "confirmed",
    paymentStatus: "paid",
    paymentMethod: "Mobile Money",
    driverId: 1, // Ajout du driverId au niveau de la réservation
    createdAt: "2024-01-10T10:00:00Z",
    updatedAt: "2024-01-10T10:00:00Z",
    interCityBooking: {
      id: 1,
      bookingId: 1,
      trajetInterVilleId: 1,
      driverId: 1,
      driver: mockDrivers[0], // Amadou Ba
      smallBags: 2,
      largeBags: 1,
      typeCourse: "one_way",
      isReturnTrip: false,
      siegeBebe: false,
      animalCompagnie: false,
      adresseSupplement: false,
      specialRequests: "Prise en charge à domicile",
    },
  },
  {
    id: 2,
    bookingCode: "BK002",
    serviceType: "airport_shuttle",
    customerId: 2,
    clientName: "Fatou Sall",
    clientEmail: "fatou.sall@email.com",
    clientPhone: "+221 76 987 65 43",
    clientAddress: "Avenue Cheikh Anta Diop, Thiès",
    pickupDate: "2024-01-16",
    pickupTime: "14:30",
    pickupLocation: "Aéroport Dakar → Thiès",
    passengers: 5,
    totalPrice: 18000,
    status: "pending",
    paymentStatus: "pending",
    paymentMethod: undefined,
    driverId: 2, // Ajout du driverId au niveau de la réservation
    createdAt: "2024-01-11T14:00:00Z",
    updatedAt: "2024-01-11T14:00:00Z",
    airportShuttle: {
      id: 1,
      bookingId: 2,
      flightNumber: "AF1234",
      serviceType: "standard",
      adresseSupplement: 2000,
      siegeBebes: 1,
      animalDeCompagnie: false,
      driverId: 2,
      driver: mockDrivers[1], // Fatou Diop
      smallBags: 3,
      largeBags: 2,
      specialRequests: "Prise en charge à l'aéroport",
    },
  },
  {
    id: 3,
    bookingCode: "BK003",
    serviceType: "inter_city",
    customerId: 3,
    clientName: "Ousmane Ba",
    clientEmail: "ousmane.ba@email.com",
    clientPhone: "+221 78 456 78 90",
    clientAddress: "Quartier Médina, Kaolack",
    pickupDate: "2024-01-17",
    pickupTime: "06:00",
    pickupLocation: "Kaolack → Touba",
    passengers: 12,
    totalPrice: 25000,
    status: "confirmed",
    paymentStatus: "paid",
    paymentMethod: "Carte bancaire",
    driverId: 3, // Ajout du driverId au niveau de la réservation
    createdAt: "2024-01-12T08:00:00Z",
    updatedAt: "2024-01-12T08:00:00Z",
    interCityBooking: {
      id: 2,
      bookingId: 3,
      trajetInterVilleId: 2,
      driverId: 3,
      driver: mockDrivers[2], // Moussa Sall
      smallBags: 5,
      largeBags: 3,
      typeCourse: "round_trip",
      isReturnTrip: true,
      siegeBebe: true,
      animalCompagnie: false,
      adresseSupplement: true,
      specialRequests: "Aller-retour avec retour le lendemain",
    },
  },
  {
    id: 4,
    bookingCode: "BK004",
    serviceType: "inter_city",
    customerId: 4,
    clientName: "Aissatou Diop",
    clientEmail: "aissatou.diop@email.com",
    clientPhone: "+221 77 111 22 33",
    clientAddress: "Boulevard de la République, Ziguinchor",
    pickupDate: "2024-01-18",
    pickupTime: "07:00",
    pickupLocation: "Ziguinchor → Dakar",
    passengers: 2,
    totalPrice: 20000,
    status: "rejected",
    paymentStatus: "refunded",
    paymentMethod: "Mobile Money",
    createdAt: "2024-01-13T09:00:00Z",
    updatedAt: "202401-13T09:00:00Z",
    interCityBooking: {
      id: 3,
      bookingId: 4,
      trajetInterVilleId: 3,
      smallBags: 1,
      largeBags: 1,
      typeCourse: "one_way",
      isReturnTrip: false,
      siegeBebe: false,
      animalCompagnie: false,
      adresseSupplement: false,
      specialRequests: undefined,
    },
  },
  {
    id: 5,
    bookingCode: "BK005",
    serviceType: "airport_shuttle",
    customerId: 5,
    clientName: "Moussa Ndiaye",
    clientEmail: "moussa.ndiaye@email.com",
    clientPhone: "+221 76 555 66 77",
    clientAddress: "Rue des Ambassadeurs, Dakar",
    pickupDate: "2024-01-19",
    pickupTime: "09:00",
    pickupLocation: "Dakar → Aéroport Dakar",
    passengers: 1,
    totalPrice: 8000,
    status: "deleted",
    paymentStatus: "refunded",
    paymentMethod: "Carte bancaire",
    createdAt: "2024-01-14T11:00:00Z",
    updatedAt: "2024-01-14T11:00:00Z",
    airportShuttle: {
      id: 2,
      bookingId: 5,
      flightNumber: "SN123",
      serviceType: "premium",
      adresseSupplement: 0,
      siegeBebes: 0,
      animalDeCompagnie: false,
      driverId: 2,
      smallBags: 1,
      largeBags: 0,
      specialRequests: undefined,
    },
  },
  {
    id: 6,
    bookingCode: "BK006",
    serviceType: "inter_city",
    customerId: 6,
    clientName: "Khadija Fall",
    clientEmail: "khadija.fall@email.com",
    clientPhone: "+221 77 888 99 00",
    clientAddress: "Quartier Almadies, Dakar",
    pickupDate: "2024-01-20",
    pickupTime: "16:00",
    pickupLocation: "Dakar → Saly",
    passengers: 4,
    totalPrice: 12000,
    status: "completed",
    paymentStatus: "paid",
    paymentMethod: "Mobile Money",
    createdAt: "2024-01-15T13:00:00Z",
    updatedAt: "2024-01-15T13:00:00Z",
    interCityBooking: {
      id: 4,
      bookingId: 6,
      trajetInterVilleId: 4,
      smallBags: 2,
      largeBags: 2,
      typeCourse: "one_way",
      isReturnTrip: false,
      siegeBebe: true,
      animalCompagnie: false,
      adresseSupplement: false,
      specialRequests: "Prise en charge à l'hôtel",
    },
  },
];

// Fonction pour récupérer les réservations depuis l'API externe
async function fetchBookingsFromExternalAPI(filters: {
  search?: string;
  statut?: string;
  serviceType?: string;
  date?: string;
  pays?: string;
  page: number;
  limit: number;
}): Promise<{
  bookings: Booking[];
  totalItems: number;
  stats: {
    total: number;
    confirmed: number;
    pending: number;
    totalRevenue: number;
  };
}> {
  // URL de votre API externe (à configurer selon votre backend)
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/v1";

  try {
    // Construction des paramètres pour l'API externe
    const params = new URLSearchParams();
    params.append("page", filters.page.toString());
    params.append("limit", filters.limit.toString());

    if (filters.search) params.append("search", filters.search);
    if (filters.statut && filters.statut !== "all")
      params.append("statut", filters.statut);
    if (filters.serviceType && filters.serviceType !== "all")
      params.append("serviceType", filters.serviceType);
    if (filters.date) params.append("date", filters.date);
    if (filters.pays && filters.pays !== "all")
      params.append("pays", filters.pays);

    // Appel à l'API externe
    const response = await fetch(
      `${API_BASE_URL}/bookings?${params.toString()}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          // Ajouter ici vos en-têtes d'authentification si nécessaire
          // "Authorization": `Bearer ${process.env.API_TOKEN}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Erreur API externe: ${response.status} ${response.statusText}`
      );
    }

    const externalData = await response.json();

    // Adapter la réponse de l'API externe au format attendu
    // Vous devrez ajuster cette partie selon le format de votre API externe
    return {
      bookings: externalData.data?.list || [],
      totalItems: externalData.data?.total || 0,
      stats: {
        total: externalData.data?.total || 0,
        confirmed: externalData.data?.confirmed || 0,
        pending: externalData.data?.pending || 0,
        totalRevenue: externalData.data?.totalRevenue || 0,
      },
    };
  } catch (error) {
    console.error("Erreur lors de l'appel à l'API externe:", error);

    // Fallback vers les données fictives en cas d'erreur de l'API externe
    const filteredBookings = mockBookings.filter((booking) => {
      const matchesSearch =
        !filters.search ||
        booking.clientName
          .toLowerCase()
          .includes(filters.search.toLowerCase()) ||
        booking.clientPhone.includes(filters.search) ||
        booking.pickupLocation
          .toLowerCase()
          .includes(filters.search.toLowerCase()) ||
        booking.clientAddress
          .toLowerCase()
          .includes(filters.search.toLowerCase()) ||
        booking.bookingCode
          .toLowerCase()
          .includes(filters.search.toLowerCase());

      const matchesStatus =
        !filters.statut ||
        filters.statut === "all" ||
        booking.status === filters.statut;
      const matchesServiceType =
        !filters.serviceType ||
        filters.serviceType === "all" ||
        booking.serviceType === filters.serviceType;
      const matchesDate = !filters.date || booking.pickupDate === filters.date;

      return (
        matchesSearch && matchesStatus && matchesServiceType && matchesDate
      );
    });

    return {
      bookings: filteredBookings,
      totalItems: filteredBookings.length,
      stats: {
        total: mockBookings.length,
        confirmed: mockBookings.filter((b) => b.status === "confirmed").length,
        pending: mockBookings.filter((b) => b.status === "pending").length,
        totalRevenue: mockBookings.reduce((sum, b) => sum + b.totalPrice, 0),
      },
    };
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Paramètres de pagination
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "5");

    // Paramètres de filtrage
    const search = searchParams.get("search") || "";
    const statut = searchParams.get("statut") || "";
    const serviceType = searchParams.get("serviceType") || "";
    const date = searchParams.get("date") || "";
    const pays = searchParams.get("pays") || "";
    // Récupérer les données depuis l'API externe
    const {
      bookings: allBookings,
      totalItems,
      stats,
    } = await fetchBookingsFromExternalAPI({
      search: search || undefined,
      statut: statut || undefined,
      pays: pays || undefined,
      serviceType: serviceType || undefined,
      date: date || undefined,
      page,
      limit,
    });

    // L'API externe gère déjà la pagination, pas besoin de pagination supplémentaire
    return NextResponse.json({
      success: true,
      data: {
        bookings: allBookings, // Utiliser directement les données de l'API externe
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalItems / limit),
          totalItems,
          itemsPerPage: limit,
          hasNextPage: page < Math.ceil(totalItems / limit),
          hasPreviousPage: page > 1,
        },
        stats,
      },
    });
  } catch (error) {
    console.error("Erreur lors de la récupération des réservations:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Erreur lors de la récupération des réservations",
      },
      { status: 500 }
    );
  }
}
