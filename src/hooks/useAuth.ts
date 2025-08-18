import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  apiService,
  LoginRequest,
  ResetPasswordRequest,
  UpdateProfileRequest,
} from "@/lib/api";
import { User } from "@/lib/api";

export function useAuth() {
  const [admin, setAdmin] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const checkAuth = () => {
      const token = apiService.getAuthToken();
      const adminData = apiService.getCurrentAdmin();

      if (token && adminData) {
        setAdmin(adminData);
        setIsAuthenticated(true);
      } else {
        setAdmin(null);
        setIsAuthenticated(false);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Login
  const login = useCallback(
    async (credentials: LoginRequest) => {
      try {
        setLoading(true);
        const response = await apiService.login(credentials);

        console.log(`response : ${JSON.stringify(response)}`);

        if (response.status !== 200) {
          throw new Error(response.message || "Erreur lors de la connexion");
        }

        setAdmin(response.data.user);
        setIsAuthenticated(true);

        toast.success(response.message || "Connexion réussie");

        // Rediriger vers le dashboard
        router.push("/admin/dashboard");

        return response;
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Erreur lors de la connexion";
        toast.error(errorMessage);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  // Logout
  const logout = useCallback(async () => {
    try {
      await apiService.logout();

      setAdmin(null);
      setIsAuthenticated(false);

      toast.success("Déconnexion réussie");

      // Rediriger vers la page de login
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
      // Nettoyer quand même l'état local
      setAdmin(null);
      setIsAuthenticated(false);
      router.push("/");
    }
  }, [router]);

  // Reset Password
  const resetPassword = useCallback(async (passwords: ResetPasswordRequest) => {
    try {
      setLoading(true);
      const response = await apiService.resetPassword(passwords);

      console.log(`resetPassword: ${JSON.stringify(response)}`);
      if (response.status !== 200) {
        throw new Error(
          response.message || "Erreur lors de la réinitialisation"
        );
      }

      toast.success(
        response.message || "Mot de passe réinitialisé avec succès"
      );

      return response;
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Erreur lors de la réinitialisation";
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update Profile
  const updateProfile = useCallback(async (profile: UpdateProfileRequest) => {
    try {
      setLoading(true);
      const response = await apiService.updateProfile(profile);

      // Mettre à jour l'état local
      setAdmin(response.data);

      toast.success(response.message || "Profil mis à jour avec succès");

      return response;
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Erreur lors de la mise à jour";
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Check if user is super admin
  const isSuperAdmin = useCallback(() => {
    return admin?.role === "super_admin" || false;
  }, [admin]);

  // Check if user must change password
  const mustChangePassword = useCallback(() => {
    return admin?.statut === "must_change_password" || false;
  }, [admin]);

  return {
    admin,
    loading,
    isAuthenticated,
    login,
    logout,
    resetPassword,
    updateProfile,
    isSuperAdmin,
    mustChangePassword,
  };
}
