const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/v1";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginRequestAdmin {
  email: string;
  password: string;
}

export interface User {
  id: string;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
  role: string;
  statut: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface LoginResponse {
  status: number;
  message: string;
  data: {
    access_token: string;
    user: Admin;
  };
}

export interface ResetPasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface ResetPasswordResponse {
  status: number;
  message: string;
  data: Admin;
}

export interface UpdateProfileRequest {
  prenom?: string;
  nom?: string;
  email?: string;
  telephone?: string;
  adresse?: string;
  role?: string;
  statut?: string;
}

export interface UpdateProfileResponse {
  status: number;
  message: string;
  data: Admin | null;
}

// Interfaces pour la gestion des administrateurs
export interface Admin {
  id: string;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
  role: string;
  statut: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface GetAdminsResponse {
  status: number;
  message: string;
  data: {
    list: Admin[];
    total: number;
  };
}

export interface CreateAdminRequest {
  email: string;
  firstName: string;
  lastName: string;
}

export interface CreateAdminResponse {
  status: number;
  message: string;
  data: Admin;
}

export interface UpdateAdminRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
}

export interface UpdateAdminResponse {
  status: number;
  message: string;
  data: Admin;
}

export interface DeleteAdminResponse {
  status: number;
  message: string;
  data: Admin | null;
}

export interface GetAdminDetailsResponse {
  status: number;
  message: string;
  data: Admin;
}

export interface ResetAdminPasswordRequest {
  method: "email" | "admin" | "temporary";
  newPassword?: string;
}

export interface ResetAdminPasswordResponse {
  status: number;
  message: string;
  data: Admin | null;
}

export interface LockAdminAccountResponse {
  status: number;
  message: string;
  data: Admin;
}

export interface DeleteAdminAccountResponse {
  status: number;
  message: string;
  data: {
    success: boolean;
    deletedAdmin: Admin;
  };
}

class ApiService {
  private getAuthHeaders(): HeadersInit {
    const token = this.getAuthToken();
    const headers = {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }
    return response.json();
  }

  async login(credentials: LoginRequestAdmin): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/admin/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const data = await this.handleResponse<LoginResponse>(response);
    if (data.data?.access_token) {
      sessionStorage.setItem("access_token", data.data.access_token);
      sessionStorage.setItem("user", JSON.stringify(data.data.user));
    }
    return data;
  }

  async logout(): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/admin/logout`, {
        method: "POST",
        headers: this.getAuthHeaders(),
      });
      await this.handleResponse(response);
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    } finally {
      sessionStorage.removeItem("access_token");
      sessionStorage.removeItem("user");
    }
  }

  async resetPassword(
    passwords: ResetPasswordRequest
  ): Promise<ResetPasswordResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/admin/change-password`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(passwords),
    });

    const data = await this.handleResponse<ResetPasswordResponse>(response);

    return data;
  }

  async updateProfile(
    profile: UpdateProfileRequest
  ): Promise<UpdateProfileResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/admin/profile`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(profile),
    });

    const data = await this.handleResponse<UpdateProfileResponse>(response);
    // Mettre à jour les données en session
    if (data.data) {
      sessionStorage.setItem("user", JSON.stringify(data.data));
    }
    return data;
  }

  async getAdmins(): Promise<GetAdminsResponse> {
    const response = await fetch(`${API_BASE_URL}/admin`, {
      method: "GET",
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse<GetAdminsResponse>(response);
  }

  async getAdminDetails(adminId: number): Promise<GetAdminDetailsResponse> {
    const response = await fetch(`${API_BASE_URL}/admin/${adminId}/details`, {
      method: "GET",
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse<GetAdminDetailsResponse>(response);
  }

  async createAdmin(
    adminData: CreateAdminRequest
  ): Promise<CreateAdminResponse> {
    const response = await fetch(`${API_BASE_URL}/admin`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(adminData),
    });

    return this.handleResponse<CreateAdminResponse>(response);
  }

  async updateAdmin(
    adminId: number,
    adminData: UpdateAdminRequest
  ): Promise<UpdateAdminResponse> {
    const response = await fetch(`${API_BASE_URL}/admin/${adminId}`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(adminData),
    });

    return this.handleResponse<UpdateAdminResponse>(response);
  }

  async deleteAdmin(adminId: number): Promise<DeleteAdminResponse> {
    const response = await fetch(`${API_BASE_URL}/admin/${adminId}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse<DeleteAdminResponse>(response);
  }

  async toggleAdminStatus(adminId: number): Promise<UpdateAdminResponse> {
    const response = await fetch(
      `${API_BASE_URL}/admin/${adminId}/update-status`,
      {
        method: "PUT",
        headers: this.getAuthHeaders(),
      }
    );

    return this.handleResponse<UpdateAdminResponse>(response);
  }

  async resetAdminPassword(
    adminId: number,
    resetData: ResetAdminPasswordRequest
  ): Promise<ResetAdminPasswordResponse> {
    const response = await fetch(
      `${API_BASE_URL}/admin/${adminId}/reset-password`,
      {
        method: "PUT",
        headers: this.getAuthHeaders(),
        body: JSON.stringify(resetData),
      }
    );

    return this.handleResponse<ResetAdminPasswordResponse>(response);
  }

  async lockAdminAccount(adminId: number): Promise<LockAdminAccountResponse> {
    const response = await fetch(`${API_BASE_URL}/admin/${adminId}/lock`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse<LockAdminAccountResponse>(response);
  }

  async deleteAdminAccount(
    adminId: number
  ): Promise<DeleteAdminAccountResponse> {
    const response = await fetch(`${API_BASE_URL}/admin/${adminId}/delete`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    });
    return this.handleResponse<DeleteAdminAccountResponse>(response);
  }

  getCurrentAdmin() {
    const adminData = sessionStorage.getItem("user");
    return adminData ? JSON.parse(adminData) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getAuthToken();
  }

  getAuthToken(): string | null {
    return sessionStorage.getItem("access_token");
  }
}

export const apiService = new ApiService();
