// services/trajetService.ts

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.mysubito.net/v1";

import { apiService } from "./api";

// Interfaces pour les trajets
export interface Ville {
  id: number;
  name: string;
  description: string;
  image: string[];
  isAeroport: boolean;
  statut: string;
  pays: string;
  createdAt: string;
  updatedAt: string;
}

export interface Vehicule {
  id: number;
  marque: string;
  model: string;
  transmission: string;
  nombrePlace: number;
  petitBagage: number;
  grandBagage: number;
  statut: string;
  ordre: number;
  image: string[];
  categorie: string;
  climatisation: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Trajet {
  id: number;
  villeDepartId: number;
  villeArriveeId: number;
  vehiculeId: number;
  prixAllerSimple: number;
  prixAllerRetour: number;
  statut: string;
  prixAdresseSupplementaire: number;
  prixSiegeBebe: number;
  prixAnimalCompagnie: number;
  createdAt: string;
  updatedAt: string;
  villeArrivee: Ville;
  villeDepart: Ville;
  vehicule: Vehicule;
}

export interface TrajetResponse {
  message: string;
  status: number;
  data: {
    list: Trajet[];
    active: number;
    total: number;
    page: number;
    pageSize: number;
  };
}

export interface TrajetForm {
  villeDepartId: number;
  villeArriveeId: number;
  vehiculeId: number;
  prixAllerSimple: number;
  prixAllerRetour: number;
  statut?: string;
  prixAdresseSupplementaire?: number;
  prixSiegeBebe?: number;
  prixAnimalCompagnie?: number;
}

export interface SingleTrajetResponse {
  message: string;
  status: number;
  data: Trajet;
}

// Paramètres de filtrage
export interface TrajetFilters {
  search?: string;
  villeDepartId?: number;
  villeArriveeId?: number;
  isAeroport?: boolean;
  statut?: string;
  page?: number;
  pageSize?: number;
}

class TrajetService {
  private getAuthHeaders() {
    // Si l'API nécessite une authentification
    const token = apiService?.getAuthToken?.();
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  // Récupérer tous les trajets avec filtres optionnels
  async getTrajets(filters?: TrajetFilters): Promise<TrajetResponse> {
    const searchParams = new URLSearchParams();

    if (filters?.search) searchParams.append("search", filters.search);
    if (filters?.villeDepartId) 
      searchParams.append("villeDepartId", filters.villeDepartId.toString());
    if (filters?.villeArriveeId) 
      searchParams.append("villeArriveeId", filters.villeArriveeId.toString());
    if (filters?.isAeroport !== undefined) 
      searchParams.append("isAeroport", filters.isAeroport.toString());
    if (filters?.statut) searchParams.append("statut", filters.statut);
    if (filters?.page) searchParams.append("page", filters.page.toString());
    if (filters?.pageSize) 
      searchParams.append("pageSize", filters.pageSize.toString());

    const url = `${API_BASE_URL}/trajet-aeroport${
      searchParams.toString() ? `?${searchParams.toString()}` : ""
    }`;

    try {
      const response = await fetch(url, {
        method: "POST", // Selon votre exemple, l'API utilise POST
        headers: this.getAuthHeaders(),
        body: JSON.stringify({}), // Corps vide selon votre exemple
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Erreur lors de la récupération des trajets:", error);
      throw error;
    }
  }

  // Récupérer un trajet spécifique
  async getTrajet(id: number): Promise<SingleTrajetResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/trajet-aeroport/${id}`, {
        method: "GET",
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Erreur lors de la récupération du trajet:", error);
      throw error;
    }
  }

  // Créer un nouveau trajet
  async createTrajet(trajet: TrajetForm): Promise<SingleTrajetResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/trajet-aeroport/create`, {
        method: "POST",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(trajet),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Erreur lors de la création du trajet:", error);
      throw error;
    }
  }

  // Mettre à jour un trajet
  async updateTrajet(
    id: number, 
    trajet: Partial<TrajetForm>
  ): Promise<SingleTrajetResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/trajet-aeroport/${id}`, {
        method: "PUT",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(trajet),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Erreur lors de la mise à jour du trajet:", error);
      throw error;
    }
  }

  // Supprimer un trajet
  async deleteTrajet(id: number): Promise<SingleTrajetResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/trajet-aeroport/${id}`, {
        method: "DELETE",
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Erreur lors de la suppression du trajet:", error);
      throw error;
    }
  }

  // Mettre à jour le statut d'un trajet
  async updateStatut(
    id: number, 
    statut: string
  ): Promise<SingleTrajetResponse> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/trajet-aeroport/${id}/update-statut`,
        {
          method: "PUT",
          headers: this.getAuthHeaders(),
          body: JSON.stringify({ statut }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Erreur lors de la mise à jour du statut:", error);
      throw error;
    }
  }

  // Récupérer les trajets par ville de départ
  async getTrajetsByVilleDepart(
    villeDepartId: number
  ): Promise<TrajetResponse> {
    return this.getTrajets({ villeDepartId });
  }

  // Récupérer les trajets par ville d'arrivée
  async getTrajetsByVilleArrivee(
    villeArriveeId: number
  ): Promise<TrajetResponse> {
    return this.getTrajets({ villeArriveeId });
  }

  // Récupérer uniquement les trajets vers/depuis les aéroports
  async getTrajetsAeroport(): Promise<TrajetResponse> {
    return this.getTrajets({ isAeroport: true });
  }

  // Méthode utilitaire pour transformer les données
  transformTrajetData(trajet: Trajet) {
    return {
      id: trajet.id,
      titre: `${trajet.villeDepart.name} - ${trajet.villeArrivee.name}`,
      villeDepart: trajet.villeDepart.name,
      villeArrivee: trajet.villeArrivee.name,
      prixAllerSimple: trajet.prixAllerSimple,
      prixAllerRetour: trajet.prixAllerRetour,
      vehicule: `${trajet.vehicule.marque} ${trajet.vehicule.model}`,
      nombrePlaces: trajet.vehicule.nombrePlace,
      climatisation: trajet.vehicule.climatisation,
      statut: trajet.statut,
      image: trajet.villeDepart.image?.[0] || null,
    };
  }
}

// Export de l'instance du service
export const trajetService = new TrajetService();