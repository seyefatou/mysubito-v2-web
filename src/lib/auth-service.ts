import axios from "axios";

const API_BASE_URL = "https://api.mysubito.net/v1";

// Configuration axios avec intercepteurs
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercepteur pour ajouter le token d'authentification
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs de réponse
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré ou invalide
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Types pour les réponses API
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
  password: string;
}

export interface User {
  id: number;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
  statut: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponse {
  message: string;
  status: number;
  data: {
    access_token: string;
    user: User;
  };
}

export interface RegisterResponse {
  message: string;
  status: number;
  data: {
    access_token: string;
    user: User;
  };
}

export interface ApiError {
  message: string;
  error: string;
  statusCode: number;
}

interface ApiResponse {
  status: number;
  message: string;
  data?: {
    token?: string;
    user?: {
      id: number;
      email: string;
      firstName: string;
      lastName: string;
      role: string;
    };
  };
}

interface ResetPasswordResponse {
  status: number;
  message: string;
  data?: {
    success: boolean;
  };
}

interface ApiErrorResponse {
  message: string;
  error: string;
  statusCode: number;
}

interface AxiosErrorResponse {
  response?: {
    data?: ApiErrorResponse;
    status?: number;
  };
}

// Service d'authentification
export const authService = {
  // Connexion
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await apiClient.post<LoginResponse>(
        "/auth/customer/login",
        credentials
      );

      // Stocker le token et les données utilisateur
      if (response.data.data.access_token) {
        localStorage.setItem("access_token", response.data.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.data.user));
      }

      return response.data;
    } catch (error: unknown) {
      console.error("Erreur API login:", error);

      if (error && typeof error === "object" && "response" in error) {
        const axiosError = error as AxiosErrorResponse;
        if (axiosError.response?.data) {
          throw axiosError.response.data;
        }
      }

      throw {
        message: "Erreur de connexion",
        error: "Impossible de se connecter au serveur",
        statusCode: 500,
      } as ApiError;
    }
  },

  // Inscription
  async register(userData: RegisterRequest): Promise<RegisterResponse> {
    try {
      const response = await apiClient.post<RegisterResponse>(
        "/auth/customer/register",
        userData
      );

      // Stocker le token et les données utilisateur (connexion automatique)
      if (response.data.data.access_token) {
        localStorage.setItem("access_token", response.data.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.data.user));
      }

      return response.data;
    } catch (error: unknown) {
      console.error("Erreur API register:", error);

      if (error && typeof error === "object" && "response" in error) {
        const axiosError = error as AxiosErrorResponse;
        if (axiosError.response?.data) {
          throw axiosError.response.data;
        }
      }

      throw {
        message: "Erreur d'inscription",
        error: "Impossible de créer le compte",
        statusCode: 500,
      } as ApiError;
    }
  },

  // Déconnexion
  logout() {
    try {
      // Supprimer les données du localStorage
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");

      // Déclencher un événement personnalisé pour notifier les autres composants
      window.dispatchEvent(new CustomEvent("auth:logout"));

      console.log("Déconnexion réussie");
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    }
  },

  // Vérifier si l'utilisateur est connecté
  isAuthenticated(): boolean {
    return !!localStorage.getItem("access_token");
  },

  // Obtenir les données utilisateur
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  // Obtenir le token d'accès
  getAccessToken(): string | null {
    return localStorage.getItem("access_token");
  },

async resetPassword(
  token: string,
  newPassword: string
): Promise<ResetPasswordResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/customer/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, 
      },
      body: JSON.stringify({
        newPassword, 
      }),
    });

    if (!response.ok) {
      throw new Error(`Erreur API: ${response.status}`);
    }

    const data: ResetPasswordResponse = await response.json();
    return data;
  } catch (error) {
    console.error(
      "Erreur lors de la réinitialisation du mot de passe:",
      error
    );
    throw error;
  }
}

};

export default apiClient;
