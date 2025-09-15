import axios from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/v1";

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
      
      // Déclencher l'événement de déconnexion
      window.dispatchEvent(new CustomEvent("auth:logout"));
      
      // Rediriger seulement si nous ne sommes pas déjà sur la page de login
      if (!window.location.pathname.includes('/login')) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Types pour les réponses API
export interface LoginRequest {
  username: string;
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

interface ResetPasswordRequest {
  newPassword: string;
}

interface ResetPasswordResponse {
  status: number;
  message: string;
  data?: {
    success: boolean;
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
        
        // Déclencher un événement de connexion réussie
        window.dispatchEvent(new CustomEvent("auth:login", {
          detail: response.data.data.user
        }));
      }

      return response.data;
    } catch (error: unknown) {
      console.error("Erreur API login:", error);

      if (axios.isAxiosError(error) && error.response) {
        throw error.response.data;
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
        
        // Déclencher un événement de connexion réussie
        window.dispatchEvent(new CustomEvent("auth:login", {
          detail: response.data.data.user
        }));
      }

      return response.data;
    } catch (error: unknown) {
      console.error("Erreur API register:", error);

      if (axios.isAxiosError(error) && error.response) {
        throw error.response.data;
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

      return true;
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
      return false;
    }
  },

  // Vérifier si l'utilisateur est connecté
  isAuthenticated(): boolean {
    const token = localStorage.getItem("access_token");
    if (!token) return false;
    
    // Vérifier si le token est expiré (optionnel)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  },

  // Obtenir les données utilisateur
  getCurrentUser(): User | null {
    try {
      const userStr = localStorage.getItem("user");
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  },

  // Obtenir le token d'accès
  getAccessToken(): string | null {
    return localStorage.getItem("access_token");
  },

  // Réinitialisation du mot de passe
  async resetPassword(newPassword: string): Promise<ResetPasswordResponse> {
    try {
      const token = this.getAccessToken();
      if (!token) {
        throw new Error("Token d'authentification manquant");
      }

      const response = await apiClient.post<ResetPasswordResponse>(
        "/auth/customer/reset-password",
        { newPassword } as ResetPasswordRequest
      );

      return response.data;
    } catch (error: unknown) {
      console.error("Erreur lors de la réinitialisation du mot de passe:", error);

      if (axios.isAxiosError(error) && error.response) {
        throw error.response.data;
      }

      throw {
        message: "Erreur de réinitialisation",
        error: "Impossible de réinitialiser le mot de passe",
        statusCode: 500,
      } as ApiError;
    }
  },
};

export default apiClient;