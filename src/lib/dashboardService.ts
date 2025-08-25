// Service pour gérer les appels API du dashboard administrateur

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";

// Types pour les statistiques du dashboard
export interface DashboardStats {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  totalRevenue: number;
  todayBookings: number;
  totalDrivers: number;
  totalClients: number;
  totalCompanies: number;
}

export interface ServiceType {
  aeroportShuttle: number;
  interCityBooking: number;
  rentalCar: number;
}

// Types pour les activités récentes
export interface RecentActivity {
  id: number;
  type:
    | "booking_created"
    | "booking_confirmed"
    | "booking_completed"
    | "driver_assigned"
    | "payment_received"
    | "client_registered"
    | "driver_registered";
  message: string;
  timestamp: string;
  status: "success" | "warning" | "info" | "error";
  entityId?: number;
  entityType?: string;
}

// Types pour les aperçus des réservations par type de service
export interface ServiceTypeOverview {
  serviceType: "airport_shuttle" | "inter_city" | "rental";
  confirmedCount: number;
  pendingCount: number;
  completedCount: number;
  totalRevenue: number;
}

// Types pour les indicateurs de performance
export interface PerformanceMetrics {
  satisfactionRate: number;
  responseTime: number;
  punctualityRate: number;
  completionRate: number;
  averageRating: number;
}

// Types pour les données complètes du dashboard
export interface DashboardData {
  stats: DashboardStats;
  recentActivities: RecentActivity[];
  serviceTypeOverview: ServiceTypeOverview[];
  performanceMetrics: PerformanceMetrics;
  topDrivers: Array<{
    id: number;
    name: string;
    completedBookings: number;
    rating: number;
  }>;
  topClients: Array<{
    id: number;
    name: string;
    totalBookings: number;
    totalSpent: number;
  }>;
}

// Types pour les filtres du dashboard
export interface DashboardFilters {
  dateRange?: {
    start: string;
    end: string;
  };
  serviceType?: string;
  status?: string;
}

// Types pour les réponses de l'API
export interface DashboardResponse {
  success: boolean;
  status: number;
  message: string;
  data: DashboardData;
}

export interface DashboardStatsResponse {
  success: boolean;
  status: number;
  message: string;
  data: { stats: DashboardStats; service: ServiceType };
}

export interface RecentActivitiesResponse {
  success: boolean;
  status: number;
  message: string;
  data: RecentActivity[];
}

// Fonction principale pour récupérer toutes les données du dashboard
export async function getDashboardData(
  filters?: DashboardFilters
): Promise<DashboardResponse> {
  try {
    const token = apiService.getAuthToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    // Construire l'URL avec les filtres
    let url = `${API_BASE_URL}/statistics/dashboard`;
    if (filters) {
      const params = new URLSearchParams();
      if (filters.dateRange) {
        params.append("startDate", filters.dateRange.start);
        params.append("endDate", filters.dateRange.end);
      }
      if (filters.serviceType) {
        params.append("serviceType", filters.serviceType);
      }
      if (filters.status) {
        params.append("status", filters.status);
      }
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
    }

    const response = await fetch(url, {
      method: "GET",
      headers,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des données du dashboard:",
      error
    );
    throw new Error("Impossible de récupérer les données du dashboard");
  }
}

// Fonction pour récupérer uniquement les statistiques
export async function getDashboardStats(): Promise<DashboardStatsResponse> {
  try {
    const token = apiService.getAuthToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}/statistics/dashboard`, {
      method: "GET",
      headers,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erreur lors de la récupération des statistiques:", error);
    throw new Error("Impossible de récupérer les statistiques du dashboard");
  }
}

// Fonction pour récupérer les activités récentes
// export async function getRecentActivities(
//   limit: number = 10
// ): Promise<RecentActivitiesResponse> {
//   try {
//     const token = apiService.getAuthToken();
//     const headers: Record<string, string> = {
//       "Content-Type": "application/json",
//     };

//     if (token) {
//       headers["Authorization"] = `Bearer ${token}`;
//     }

//     const response = await fetch(
//       `${API_BASE_URL}/admin/dashboard/activities?limit=${limit}`,
//       {
//         method: "GET",
//         headers,
//       }
//     );

//     if (!response.ok) {
//       throw new Error(`Erreur HTTP: ${response.status}`);
//     }

//     const data = await response.json();
//     return data;
//   } catch (error) {
//     console.error(
//       "Erreur lors de la récupération des activités récentes:",
//       error
//     );
//     throw new Error("Impossible de récupérer les activités récentes");
//   }
// }

// Fonction pour récupérer l'aperçu des réservations par type de service
export async function getServiceTypeOverview(): Promise<{
  success: boolean;
  data: ServiceTypeOverview[];
}> {
  try {
    const token = apiService.getAuthToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(
      `${API_BASE_URL}/admin/dashboard/service-overview`,
      {
        method: "GET",
        headers,
      }
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(
      "Erreur lors de la récupération de l'aperçu des services:",
      error
    );
    throw new Error("Impossible de récupérer l'aperçu des services");
  }
}

// Fonction pour récupérer les indicateurs de performance
export async function getPerformanceMetrics(): Promise<{
  success: boolean;
  data: PerformanceMetrics;
}> {
  try {
    const token = apiService.getAuthToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(
      `${API_BASE_URL}/admin/dashboard/performance`,
      {
        method: "GET",
        headers,
      }
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des métriques de performance:",
      error
    );
    throw new Error("Impossible de récupérer les métriques de performance");
  }
}

// Fonction pour récupérer les meilleurs chauffeurs
export async function getTopDrivers(limit: number = 5): Promise<{
  success: boolean;
  data: Array<{
    id: number;
    name: string;
    completedBookings: number;
    rating: number;
  }>;
}> {
  try {
    const token = apiService.getAuthToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(
      `${API_BASE_URL}/admin/dashboard/top-drivers?limit=${limit}`,
      {
        method: "GET",
        headers,
      }
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des meilleurs chauffeurs:",
      error
    );
    throw new Error("Impossible de récupérer les meilleurs chauffeurs");
  }
}

// Fonction pour récupérer les meilleurs clients
export async function getTopClients(limit: number = 5): Promise<{
  success: boolean;
  data: Array<{
    id: number;
    name: string;
    totalBookings: number;
    totalSpent: number;
  }>;
}> {
  try {
    const token = apiService.getAuthToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(
      `${API_BASE_URL}/admin/dashboard/top-clients?limit=${limit}`,
      {
        method: "GET",
        headers,
      }
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des meilleurs clients:",
      error
    );
    throw new Error("Impossible de récupérer les meilleurs clients");
  }
}

// Fonction utilitaire pour formater les données du dashboard
export function formatDashboardData(rawData: {
  stats?: Partial<DashboardStats>;
  recentActivities?: RecentActivity[];
  serviceTypeOverview?: ServiceTypeOverview[];
  performanceMetrics?: Partial<PerformanceMetrics>;
  topDrivers?: Array<{
    id: number;
    name: string;
    completedBookings: number;
    rating: number;
  }>;
  topClients?: Array<{
    id: number;
    name: string;
    totalBookings: number;
    totalSpent: number;
  }>;
}): DashboardData {
  return {
    stats: {
      totalBookings: rawData.stats?.totalBookings || 0,
      pendingBookings: rawData.stats?.pendingBookings || 0,
      confirmedBookings: rawData.stats?.confirmedBookings || 0,
      completedBookings: rawData.stats?.completedBookings || 0,
      totalRevenue: rawData.stats?.totalRevenue || 0,
      todayBookings: rawData.stats?.todayBookings || 0,
      totalDrivers: rawData.stats?.totalDrivers || 0,
      totalClients: rawData.stats?.totalClients || 0,
      totalCompanies: rawData.stats?.totalCompanies || 0,
      //   monthlyGrowth: rawData.stats?.monthlyGrowth || 0,
      //   revenueGrowth: rawData.stats?.revenueGrowth || 0,
    },
    recentActivities: rawData.recentActivities || [],
    serviceTypeOverview: rawData.serviceTypeOverview || [],
    performanceMetrics: {
      satisfactionRate: rawData.performanceMetrics?.satisfactionRate || 0,
      responseTime: rawData.performanceMetrics?.responseTime || 0,
      punctualityRate: rawData.performanceMetrics?.punctualityRate || 0,
      completionRate: rawData.performanceMetrics?.completionRate || 0,
      averageRating: rawData.performanceMetrics?.averageRating || 0,
    },
    topDrivers: rawData.topDrivers || [],
    topClients: rawData.topClients || [],
  };
}
