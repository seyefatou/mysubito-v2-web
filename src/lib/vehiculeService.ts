const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

import { apiService } from "./api";

export interface Vehicule {
  id?: number;
  marque: string;
  model: string;
  transmission: string;
  nombrePlace: number;
  petitBagage: number;
  grandBagage: number;
  statut: string;
  ordre: number;
  image?: string[];
  categorie: string;
  climatisation?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface VehiculesListResponse {
  status: number;
  message: string;
  data: {
    list: Vehicule[];
    total: number;
    active?: number;
    page?: number;
    pageSize?: number;
  };
}

export interface VehiculeResponse {
  status: number;
  message: string;
  data: Vehicule;
}

class VehiculeService {
  private getAuthHeaders() {
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiService.getAuthToken()}`,
    };
  }

  async getVehicules(params?: {
    search?: string;
    page?: number;
    pageSize?: number;
    statut?: string;
    categorie?: string;
    transmission?: string;
    climatisation?: boolean;
  }): Promise<VehiculesListResponse> {
    const searchParams = new URLSearchParams();
    if (params?.search) searchParams.append("search", params.search);
    if (params?.page) searchParams.append("page", String(params.page));
    if (params?.pageSize)
      searchParams.append("pageSize", String(params.pageSize));
    if (params?.statut) searchParams.append("statut", params.statut);
    if (params?.categorie) searchParams.append("categorie", params.categorie);
    if (params?.transmission)
      searchParams.append("transmission", params.transmission);
    if (typeof params?.climatisation === "boolean")
      searchParams.append("climatisation", String(params.climatisation));

    const url = `${API_BASE_URL}/vehicules${
      searchParams.toString() ? `?${searchParams.toString()}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
      headers: this.getAuthHeaders(),
    });
    const data = await response.json();
    console.log(data);

    return data;
  }

  async createVehicule(payload: Vehicule): Promise<VehiculeResponse> {
    const response = await fetch(`${API_BASE_URL}/vehicules/create`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    return data;
  }

  async updateVehicule(
    id: number,
    payload: Vehicule
  ): Promise<VehiculeResponse> {
    const response = await fetch(`${API_BASE_URL}/vehicules/${id}`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    return data;
  }

  async deleteVehicule(id: number): Promise<VehiculeResponse> {
    const response = await fetch(`${API_BASE_URL}/vehicules/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });
    const data = await response.json();
    return data;
  }

  async uploadImages(
    vehiculeId: number,
    files: File[]
  ): Promise<VehiculeResponse> {
    const formData = new FormData();
    formData.append("vehiculeId", vehiculeId.toString());
    files.forEach((file) => formData.append("images", file));

    const response = await fetch(`${API_BASE_URL}/vehicules/upload-images`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiService.getAuthToken()}`,
      },
      body: formData,
    });
    const data = await response.json();
    return data;
  }

  async deleteImages(
    vehiculeId: number,
    imageUrls: string[]
  ): Promise<VehiculeResponse> {
    const response = await fetch(
      `${API_BASE_URL}/vehicules/${vehiculeId}/images`,
      {
        method: "DELETE",
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ imageUrls }),
      }
    );
    const data = await response.json();
    return data;
  }

  async updateStatus(
    vehiculeId: number,
    statut: string
  ): Promise<VehiculeResponse> {
    const response = await fetch(
      `${API_BASE_URL}/vehicules/${vehiculeId}/update_statut`,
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

export const vehiculeService = new VehiculeService();
