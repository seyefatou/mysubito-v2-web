const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";

export interface Ville {
  id: number;
  name: string;
  description?: string;
  image: string[];
  isAeroport: boolean;
  statut: string;
  pays: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CartographieResponse {
  status: number;
  message: string;
  data: {
    list: Ville[];
    active: number;
    total: number;
    page?: number;
    pageSize?: number;
  };
}

export interface VilleForm {
  id?: number;
  name: string;
  description?: string;
  image?: string[];
  isAeroport: boolean;
  statut: string;
  pays: string;
}

export interface VilleResponse {
  status: number;
  message: string;
  data?: Ville;
}

class CartographieService {
  private getAuthHeaders() {
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiService.getAuthToken()}`,
    };
  }

  async getVilles(params?: {
    search?: string;
    scope?: string;
    page?: number;
    pageSize?: number;
    pays?: string;
    statut?: string;
    isAeroport?: boolean;
  }): Promise<CartographieResponse> {
    const searchParams = new URLSearchParams();

    if (params?.search) searchParams.append("search", params.search);
    if (params?.scope) searchParams.append("scope", params.scope);
    if (params?.page) searchParams.append("page", params.page.toString());
    if (params?.pageSize)
      searchParams.append("pageSize", params.pageSize.toString());
    if (params?.pays) searchParams.append("pays", params.pays);
    if (params?.statut) searchParams.append("statut", params.statut);
    if (typeof params?.isAeroport === "boolean")
      searchParams.append("isAeroport", String(params.isAeroport));

    const url = `${API_BASE_URL}/villes${
      searchParams.toString() ? `?${searchParams.toString()}` : ""
    }`;

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: this.getAuthHeaders(),
      });

      const data = await response.json();

      return data;
    } catch (error) {
      console.error("Erreur lors de la récupération des villes:", error);
      throw error;
    }
  }

  async createVille(ville: VilleForm): Promise<VilleResponse> {
    const response = await fetch(`${API_BASE_URL}/villes/create`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(ville),
    });

    const data = await response.json();

    return data;
  }

  async updateVille(id: number, ville: VilleForm): Promise<VilleResponse> {
    const response = await fetch(`${API_BASE_URL}/villes/${id}`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(ville),
    });

    const data = await response.json();

    return data;
  }

  async deleteVille(id: number): Promise<VilleResponse> {
    const response = await fetch(`${API_BASE_URL}/villes/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });

    const data = await response.json();

    return data;
  }

  async uploadImages(villeId: number, files: File[]): Promise<VilleResponse> {
    const formData = new FormData();
    formData.append("villeId", villeId.toString());

    files.forEach((file) => {
      formData.append("images", file);
    });

    const response = await fetch(`${API_BASE_URL}/villes/upload-images`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiService.getAuthToken()}`,
        // Ne pas inclure Content-Type pour FormData
      },
      body: formData,
    });

    const data = await response.json();

    return data;
  }

  async deleteImages(
    villeId: number,
    imageUrls: string[]
  ): Promise<VilleResponse> {
    const response = await fetch(`${API_BASE_URL}/villes/${villeId}/images`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ imageUrls }),
    });

    const data = await response.json();

    return data;
  }

  async updateStatus(villeId: number, status: string): Promise<VilleResponse> {
    const response = await fetch(
      `${API_BASE_URL}/villes/${villeId}/update_statut`,
      {
        method: "PUT",
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ statut: status }),
      }
    );

    const data = await response.json();

    return data;
  }
}

export const cartographieService = new CartographieService();
