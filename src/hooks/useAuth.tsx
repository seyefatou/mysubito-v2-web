"use client";

import { useState, useEffect, createContext, useContext } from "react";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<boolean>;
  resetPassword: (token: string, password: string) => Promise<boolean>;
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté au chargement
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Vérifier le token dans localStorage
      const token = localStorage.getItem("auth_token");
      if (token) {
        // Simuler une vérification de token
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Utilisateur de démonstration
        const demoUser: User = {
          id: "1",
          firstName: "Fatou",
          lastName: "Seye",
          email: "fatouseye@gmail.com",
          phone: "+221 77 123 45 67",
        };

        setUser(demoUser);
      }
    } catch (error) {
      console.error("Erreur de vérification d'authentification:", error);
      localStorage.removeItem("auth_token");
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);

      // Simulation d'une requête API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Vérification simple pour la démo
      if (email && password) {
        const demoUser: User = {
          id: "1",
          firstName: "Fatou",
          lastName: "Seye",
          email: email,
          phone: "+221 77 123 45 67",
        };

        setUser(demoUser);
        localStorage.setItem("auth_token", "demo_token_123");
        return true;
      }

      return false;
    } catch (error) {
      console.error("Erreur de connexion:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    try {
      setIsLoading(true);

      // Simulation d'une requête API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Création d'un nouvel utilisateur
      const newUser: User = {
        id: Date.now().toString(),
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
      };

      setUser(newUser);
      localStorage.setItem("auth_token", "demo_token_123");
      return true;
    } catch (error) {
      console.error("Erreur d'inscription:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_token");
  };

  const forgotPassword = async (email: string): Promise<boolean> => {
    try {
      setIsLoading(true);

      // Simulation d'un envoi d'email
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // En production, ici on enverrait un email avec un lien de réinitialisation
      console.log(`Email de réinitialisation envoyé à: ${email}`);

      return true;
    } catch (error) {
      console.error("Erreur d'envoi d'email:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (
    token: string,
    password: string
  ): Promise<boolean> => {
    try {
      setIsLoading(true);

      // Simulation d'une réinitialisation
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // En production, ici on vérifierait le token et mettrait à jour le mot de passe
      console.log("Mot de passe réinitialisé avec succès");

      return true;
    } catch (error) {
      console.error("Erreur de réinitialisation:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider");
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
