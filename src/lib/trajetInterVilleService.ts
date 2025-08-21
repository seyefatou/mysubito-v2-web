const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";
import { Ville } from "./catographieService";
import { Vehicule } from "./vehiculeService";

export interface TrajetInterVille {
  id?: number;
  villeDepartId: number;
  villeDepart?: Ville;
  villeArriveeId: number;
  villeArrivee?: Ville;
  vehiculeId: number;
  vehicule?: Vehicule;
  prixAllerSimple: number;
  prixAllerRetour: number;
  statut: string;
  prixAdresseSupplementaire: number;
  prixSiegeBebe?: number;
  prixAnimalCompagnie?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TrajetInterVilleListResponse {
  status: number;
  message: string;
  data: {
    list: TrajetInterVille[];
    total: number;
    active?: number;
    page?: number;
    pageSize?: number;
  };
}

export interface TrajetInterVilleResponse {
  status: number;
  message: string;
  data: TrajetInterVille;
}

class TrajetInterVilleService {
  private getAuthHeaders() {
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiService.getAuthToken()}`,
    };
  }

  async getTrajets(params?: {
    search?: string;
    page?: number;
    pageSize?: number;
    statut?: string;
    villeDepartId?: number;
    villeArriveeId?: number;
    vehiculeId?: number;
  }): Promise<TrajetInterVilleListResponse> {
    const searchParams = new URLSearchParams();
    if (params?.search) searchParams.append("search", params.search);
    if (params?.page) searchParams.append("page", String(params.page));
    if (params?.pageSize)
      searchParams.append("pageSize", String(params.pageSize));
    if (params?.statut) searchParams.append("statut", params.statut);
    if (params?.villeDepartId)
      searchParams.append("villeDepartId", String(params.villeDepartId));
    if (params?.villeArriveeId)
      searchParams.append("villeArriveeId", String(params.villeArriveeId));
    if (params?.vehiculeId)
      searchParams.append("vehiculeId", String(params.vehiculeId));

    const url = `${API_BASE_URL}/trajet-inter-ville${
      searchParams.toString() ? `?${searchParams.toString()}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
      headers: this.getAuthHeaders(),
    });
    const data = await response.json();
    return data;
  }

  async createTrajet(
    payload: TrajetInterVille
  ): Promise<TrajetInterVilleResponse> {
    const response = await fetch(`${API_BASE_URL}/trajet-inter-ville/create`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    return data;
  }

  async updateTrajet(
    id: number,
    payload: TrajetInterVille
  ): Promise<TrajetInterVilleResponse> {
    const response = await fetch(`${API_BASE_URL}/trajet-inter-ville/${id}`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    return data;
  }

  async deleteTrajet(id: number): Promise<TrajetInterVilleResponse> {
    const response = await fetch(`${API_BASE_URL}/trajet-inter-ville/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });
    const data = await response.json();
    return data;
  }

  async getTrajetById(id: number): Promise<TrajetInterVilleResponse> {
    const response = await fetch(`${API_BASE_URL}/trajet-inter-ville/${id}`, {
      method: "GET",
      headers: this.getAuthHeaders(),
    });
    const data = await response.json();
    return data;
  }

  async updateStatus(
    id: number,
    statut: string
  ): Promise<TrajetInterVilleResponse> {
    const response = await fetch(
      `${API_BASE_URL}/trajet-inter-ville/${id}/update_statut`,
      {
        method: "PUT",
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ statut }),
      }
    );
    const data = await response.json();
    return data;
  }
}

export const trajetInterVilleService = new TrajetInterVilleService();
