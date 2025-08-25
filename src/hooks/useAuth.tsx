"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  authService,
  User as AuthUser,
  RegisterRequest,
} from "@/lib/auth-service";
import {
  Admin,
  UpdateProfileRequest,
  UpdateProfileResponse,
  User as ApiUser,
  ResetPasswordRequest,
  ResetPasswordResponse,
} from "@/lib/api";

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  admin: Admin | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (userData: RegisterRequest) => Promise<void>;
  logout: () => void;
  updateProfile: (data: UpdateProfileRequest) => Promise<UpdateProfileResponse>;
  resetPassword: (data: ResetPasswordRequest) => Promise<ResetPasswordResponse>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Vérifier l'authentification au chargement de l'application
    const checkAuth = () => {
      try {
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error(
          "Erreur lors de la vérification de l'authentification:",
          error
        );
        authService.logout();
      } finally {
        setIsLoading(false);
      }
    };

    // Écouter l'événement de déconnexion
    const handleLogout = () => {
      setUser(null);
    };

    checkAuth();

    window.addEventListener("auth:logout", handleLogout);

    return () => {
      window.removeEventListener("auth:logout", handleLogout);
    };
  }, []);

  const login = async (username: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await authService.login({ username, password });
      setUser(response.data.user);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterRequest) => {
    setIsLoading(true);
    try {
      const response = await authService.register(userData);
      setUser(response.data.user);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    try {
      // Déconnexion via le service
      authService.logout();

      // Mettre à jour l'état local
      setUser(null);

      console.log("Déconnexion via useAuth réussie");
    } catch (error) {
      console.error("Erreur lors de la déconnexion via useAuth:", error);
    }
  };

  const updateProfile = async (data: UpdateProfileRequest) => {
    setIsLoading(true);
    try {
      // Simulation de mise à jour du profil admin
      // Ici vous pourriez appeler une API pour mettre à jour le profil
      console.log("Mise à jour du profil admin:", data);

      // Simuler une réponse de succès avec un objet ApiUser complet
      const updatedUser: ApiUser = {
        id: user?.id.toString() || "",
        prenom: data.prenom || user?.prenom || "",
        nom: data.nom || user?.nom || "",
        email: data.email || user?.email || "",
        telephone: data.telephone || user?.telephone || "",
        adresse: data.adresse || user?.adresse || "",
        role: data.role || "admin",
        statut: data.statut || user?.statut || "ACTIVE",
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
      };

      return {
        status: 200,
        message: "Profile updated successfully",
        data: updatedUser,
      };
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (data: ResetPasswordRequest) => {
    setIsLoading(true);
    try {
      // Simulation de réinitialisation du mot de passe
      // Ici vous pourriez appeler une API pour réinitialiser le mot de passe
      console.log("Demande de réinitialisation du mot de passe:", data);

      // Simuler une réponse de succès avec un objet User valide
      const response: ResetPasswordResponse = {
        status: 200,
        message: "Password reset successful",
        data: {
          id: user?.id.toString() || "",
          prenom: user?.prenom || "",
          nom: user?.nom || "",
          email: user?.email || "",
          telephone: user?.telephone || "",
          adresse: user?.adresse || "",
          role: "admin",
          statut: user?.statut || "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
        },
      };
      return response;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Créer un objet Admin à partir des données User
  const createAdminFromUser = (user: AuthUser): Admin => ({
    id: user.id.toString(),
    prenom: user.prenom,
    nom: user.nom,
    email: user.email,
    telephone: user.telephone,
    adresse: user.adresse,
    role: "admin",
    statut: user.statut,
    createdAt: new Date(user.createdAt),
    updatedAt: new Date(user.updatedAt),
    deletedAt: null,
  });

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    admin: user ? createAdminFromUser(user) : null,
    loading: isLoading,
    login,
    register,
    logout,
    updateProfile,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// Hook pour protéger les routes
export function useRequireAuth() {
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Rediriger vers la page de connexion
      window.location.href = "/login";
    }
  }, [isAuthenticated, isLoading]);

  return { isAuthenticated, isLoading };
}
