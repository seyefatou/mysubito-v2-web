"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { Eye, EyeOff, Lock, ArrowRight, Check, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Header from "@/components/Header";
import AuthGuard from "@/components/AuthGuard";

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    setIsLoading(true);

    try {
      // Simulation d'une requête API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Afficher le message de succès
      setIsSuccess(true);
    } catch (error) {
      console.error("Erreur de réinitialisation:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isPasswordValid = formData.password.length >= 8;
  const isPasswordMatch = formData.password === formData.confirmPassword;

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white relative overflow-hidden">
        {/* Header */}
        <Header />

        {/* Arrière-plan avec motif */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        </div>

        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <div className="w-full min-h-screen bg-white/10 backdrop-blur-xl border border-white/20 overflow-hidden">
            <div className="flex flex-col lg:flex-row min-h-screen">
              {/* Section de gauche - Formulaire */}
              <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-12 flex items-center justify-center relative overflow-hidden">
                {/* Éléments décoratifs d'arrière-plan */}
                <div className="absolute inset-0">
                  {/* Formes géométriques */}
                  <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-20 sm:w-32 h-20 sm:h-32 bg-gradient-to-br from-[#f24c74]/10 to-[#f67773]/10 rounded-full blur-xl"></div>
                  <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-16 sm:w-24 h-16 sm:h-24 bg-gradient-to-tl from-[#f67773]/15 to-[#f24c74]/15 rounded-full blur-lg"></div>
                  <div className="absolute top-1/2 left-1/4 w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-r from-[#f24c74]/20 to-transparent rounded-lg transform rotate-45 blur-md"></div>

                  {/* Points décoratifs */}
                  <div className="absolute top-20 sm:top-32 right-10 sm:right-20 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-[#f24c74]/40 rounded-full"></div>
                  <div className="absolute bottom-20 sm:bottom-40 left-8 sm:left-16 w-2 sm:w-3 h-2 sm:h-3 bg-[#f67773]/50 rounded-full"></div>
                  <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-[#f24c74]/60 rounded-full"></div>
                  <div className="absolute top-1/4 left-1/2 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-[#f67773]/30 rounded-full"></div>
                  <div className="absolute bottom-1/3 right-1/2 w-1 h-1 bg-[#f24c74]/50 rounded-full"></div>

                  {/* Formes carrées */}
                  <div className="absolute top-8 sm:top-16 right-1/4 w-6 sm:w-8 h-6 sm:h-8 border-2 border-[#f24c74]/20 rounded-lg transform rotate-12"></div>
                  <div className="absolute bottom-12 sm:bottom-24 left-1/3 w-4 sm:w-6 h-4 sm:h-6 border border-[#f67773]/30 rounded transform -rotate-6"></div>
                  <div className="absolute top-1/2 right-1/3 w-3 sm:w-4 h-3 sm:h-4 border border-[#f24c74]/25 rounded transform rotate-45"></div>

                  {/* Formes triangulaires */}
                  <div className="absolute top-20 sm:top-40 left-1/2 w-0 h-0 border-l-[6px] sm:border-l-[8px] border-l-transparent border-r-[6px] sm:border-r-[8px] border-r-transparent border-b-[12px] sm:border-b-[16px] border-b-[#f67773]/20 transform rotate-45"></div>
                  <div className="absolute bottom-16 sm:bottom-32 right-1/4 w-0 h-0 border-l-[4px] sm:border-l-[6px] border-l-transparent border-r-[4px] sm:border-r-[6px] border-r-transparent border-t-[8px] sm:border-t-[12px] border-t-[#f24c74]/15 transform -rotate-12"></div>

                  {/* Gradient de fond */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f24c74]/5 via-transparent to-[#f67773]/5"></div>

                  {/* Lignes diagonales */}
                  <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#f24c74]/10 to-transparent transform rotate-12"></div>
                    <div className="absolute bottom-1/4 right-0 w-full h-px bg-gradient-to-l from-transparent via-[#f67773]/10 to-transparent transform -rotate-8"></div>
                  </div>
                </div>

                <div className="w-full max-w-sm sm:max-w-md relative z-10">
                  {/* Logo et titre */}
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex mb-4">
                      <Image
                        src="/assets/logo/logo_subito.png"
                        alt="Mysubito"
                        width={80}
                        height={80}
                        className="sm:w-[100px] sm:h-[100px]"
                      />
                    </div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                      Mot de passe mis à jour !
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg text-gray-600">
                      Votre mot de passe a été réinitialisé avec succès
                    </p>
                  </div>

                  {/* Message de succès */}
                  <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full mb-4">
                      <Check className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
                    </div>

                    <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
                      Réinitialisation réussie
                    </h2>

                    <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                      Votre mot de passe a été mis à jour. Vous pouvez
                      maintenant vous connecter avec votre nouveau mot de passe.
                    </p>

                    <div className="bg-green-50 border border-green-200 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
                      <h3 className="font-semibold text-green-800 mb-2 text-sm sm:text-base">
                        Sécurité :
                      </h3>
                      <ul className="text-xs sm:text-sm text-green-700 space-y-1 text-left">
                        <li>• Votre mot de passe est maintenant sécurisé</li>
                        <li>
                          • L&apos;ancien lien de réinitialisation est expiré
                        </li>
                        <li>• Vous pouvez vous connecter immédiatement</li>
                      </ul>
                    </div>

                    {/* Bouton de connexion */}
                    <Link
                      href="/login"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-semibold py-3 px-6 rounded-xl hover:from-[#e03e5c] hover:to-[#e55a59] transition-all duration-300 shadow-lg text-sm sm:text-base"
                    >
                      Se connecter
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Section de droite - Promotion */}
              <div className="lg:w-[450px] xl:w-[550px] bg-gradient-to-r from-[#f24c74] to-[#f67773] p-6 sm:p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden">
                {/* Slider d'images en arrière-plan */}
                <div className="absolute inset-0">
                  <div className="w-full h-full bg-[url('/assets/images/suv.png')] bg-cover bg-center bg-no-repeat opacity-20 animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#f24c74]/80 to-[#f67773]/80"></div>
                </div>

                {/* Contenu avec z-index */}
                <div className="relative z-10">
                  <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">
                      Sécurisez votre compte
                    </h2>
                    <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                      Créez un mot de passe fort pour protéger votre compte et
                      vos données personnelles.
                    </p>

                    <div className="space-y-4 sm:space-y-6">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon
                            icon="mdi:shield-lock"
                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          />
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-semibold text-sm sm:text-base">
                            Protection maximale
                          </h3>
                          <p className="text-white/70 text-xs sm:text-sm">
                            Votre compte sera protégé par un mot de passe
                            sécurisé
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon
                            icon="mdi:lock-reset"
                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          />
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-semibold text-sm sm:text-base">
                            Réinitialisation simple
                          </h3>
                          <p className="text-white/70 text-xs sm:text-sm">
                            Processus en quelques étapes simples
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon
                            icon="mdi:account-check"
                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          />
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-semibold text-sm sm:text-base">
                            Accès immédiat
                          </h3>
                          <p className="text-white/70 text-xs sm:text-sm">
                            Retour à votre compte instantanément
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-white relative overflow-hidden">
        {/* Header */}
        <Header />

        {/* Arrière-plan avec motif */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        </div>

        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <div className="w-full min-h-screen bg-white/10 backdrop-blur-xl border border-white/20 overflow-hidden">
            <div className="flex flex-col lg:flex-row min-h-screen">
              {/* Section de gauche - Formulaire */}
              <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-12 flex items-center justify-center relative overflow-hidden">
                {/* Éléments décoratifs d'arrière-plan */}
                <div className="absolute inset-0">
                  {/* Formes géométriques */}
                  <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-20 sm:w-32 h-20 sm:h-32 bg-gradient-to-br from-[#f24c74]/10 to-[#f67773]/10 rounded-full blur-xl"></div>
                  <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-16 sm:w-24 h-16 sm:h-24 bg-gradient-to-tl from-[#f67773]/15 to-[#f24c74]/15 rounded-full blur-lg"></div>
                  <div className="absolute top-1/2 left-1/4 w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-r from-[#f24c74]/20 to-transparent rounded-lg transform rotate-45 blur-md"></div>

                  {/* Points décoratifs */}
                  <div className="absolute top-20 sm:top-32 right-10 sm:right-20 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-[#f24c74]/40 rounded-full"></div>
                  <div className="absolute bottom-20 sm:bottom-40 left-8 sm:left-16 w-2 sm:w-3 h-2 sm:h-3 bg-[#f67773]/50 rounded-full"></div>
                  <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-[#f24c74]/60 rounded-full"></div>
                  <div className="absolute top-1/4 left-1/2 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-[#f67773]/30 rounded-full"></div>
                  <div className="absolute bottom-1/3 right-1/2 w-1 h-1 bg-[#f24c74]/50 rounded-full"></div>

                  {/* Formes carrées */}
                  <div className="absolute top-8 sm:top-16 right-1/4 w-6 sm:w-8 h-6 sm:h-8 border-2 border-[#f24c74]/20 rounded-lg transform rotate-12"></div>
                  <div className="absolute bottom-12 sm:bottom-24 left-1/3 w-4 sm:w-6 h-4 sm:h-6 border border-[#f67773]/30 rounded transform -rotate-6"></div>
                  <div className="absolute top-1/2 right-1/3 w-3 sm:w-4 h-3 sm:h-4 border border-[#f24c74]/25 rounded transform rotate-45"></div>

                  {/* Formes triangulaires */}
                  <div className="absolute top-20 sm:top-40 left-1/2 w-0 h-0 border-l-[6px] sm:border-l-[8px] border-l-transparent border-r-[6px] sm:border-r-[8px] border-r-transparent border-b-[12px] sm:border-b-[16px] border-b-[#f67773]/20 transform rotate-45"></div>
                  <div className="absolute bottom-16 sm:bottom-32 right-1/4 w-0 h-0 border-l-[4px] sm:border-l-[6px] border-l-transparent border-r-[4px] sm:border-r-[6px] border-r-transparent border-t-[8px] sm:border-t-[12px] border-t-[#f24c74]/15 transform -rotate-12"></div>

                  {/* Gradient de fond */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f24c74]/5 via-transparent to-[#f67773]/5"></div>

                  {/* Lignes diagonales */}
                  <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#f24c74]/10 to-transparent transform rotate-12"></div>
                    <div className="absolute bottom-1/4 right-0 w-full h-px bg-gradient-to-l from-transparent via-[#f67773]/10 to-transparent transform -rotate-8"></div>
                  </div>
                </div>

                <div className="w-full max-w-sm sm:max-w-md relative z-10">
                  {/* Logo et titre */}
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex mb-4">
                      <Image
                        src="/assets/logo/logo_subito.png"
                        alt="Mysubito"
                        width={80}
                        height={80}
                        className="sm:w-[100px] sm:h-[100px]"
                      />
                    </div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                      Nouveau mot de passe
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg text-gray-600">
                      Créez un nouveau mot de passe sécurisé
                    </p>
                  </div>

                  {/* Formulaire */}
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 sm:space-y-6"
                  >
                    {/* Nouveau mot de passe */}
                    <div className="space-y-2">
                      <label
                        htmlFor="password"
                        className="text-gray-700 font-medium text-sm sm:text-base"
                      >
                        Nouveau mot de passe
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                        <input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) =>
                            handleInputChange("password", e.target.value)
                          }
                          className={`w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-4 border rounded-2xl focus:ring-2 focus:ring-[#f24c74] focus:border-transparent outline-none transition-all text-sm sm:text-base bg-gray-50 ${
                            formData.password
                              ? isPasswordValid
                                ? "border-green-300"
                                : "border-red-300"
                              : "border-gray-200"
                          }`}
                          placeholder="Minimum 8 caractères"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" />
                          ) : (
                            <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                          )}
                        </button>
                      </div>
                      {formData.password && (
                        <div
                          className={`flex items-center gap-2 text-xs sm:text-sm ${isPasswordValid ? "text-green-600" : "text-red-600"}`}
                        >
                          {isPasswordValid ? (
                            <Check className="w-3 h-3 sm:w-4 sm:h-4" />
                          ) : (
                            <div className="w-3 h-3 sm:w-4 sm:h-4" />
                          )}
                          {isPasswordValid
                            ? "Mot de passe valide"
                            : "Minimum 8 caractères requis"}
                        </div>
                      )}
                    </div>

                    {/* Confirmation mot de passe */}
                    <div className="space-y-2">
                      <label
                        htmlFor="confirmPassword"
                        className="text-gray-700 font-medium text-sm sm:text-base"
                      >
                        Confirmer le mot de passe
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                        <input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={formData.confirmPassword}
                          onChange={(e) =>
                            handleInputChange("confirmPassword", e.target.value)
                          }
                          className={`w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-4 border rounded-2xl focus:ring-2 focus:ring-[#f24c74] focus:border-transparent outline-none transition-all text-sm sm:text-base bg-gray-50 ${
                            formData.confirmPassword
                              ? isPasswordMatch
                                ? "border-green-300"
                                : "border-red-300"
                              : "border-gray-200"
                          }`}
                          placeholder="Confirmez votre mot de passe"
                          required
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" />
                          ) : (
                            <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                          )}
                        </button>
                      </div>
                      {formData.confirmPassword && (
                        <div
                          className={`flex items-center gap-2 text-xs sm:text-sm ${isPasswordMatch ? "text-green-600" : "text-red-600"}`}
                        >
                          {isPasswordMatch ? (
                            <Check className="w-3 h-3 sm:w-4 sm:h-4" />
                          ) : (
                            <div className="w-3 h-3 sm:w-4 sm:h-4" />
                          )}
                          {isPasswordMatch
                            ? "Mots de passe identiques"
                            : "Les mots de passe ne correspondent pas"}
                        </div>
                      )}
                    </div>

                    {/* Conseils de sécurité */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 sm:p-4">
                      <h3 className="font-semibold text-blue-800 mb-2 text-sm sm:text-base">
                        Conseils de sécurité :
                      </h3>
                      <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                        <li>• Utilisez au moins 8 caractères</li>
                        <li>• Combinez lettres, chiffres et symboles</li>
                        <li>• Évitez les informations personnelles</li>
                        <li>• Utilisez un mot de passe unique</li>
                      </ul>
                    </div>

                    {/* Bouton de réinitialisation */}
                    <button
                      type="submit"
                      disabled={
                        isLoading || !isPasswordValid || !isPasswordMatch
                      }
                      className="w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-semibold py-3 sm:py-4 px-6 rounded-2xl hover:from-[#e03e5c] hover:to-[#e55a59] transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Mise à jour en cours...
                        </>
                      ) : (
                        <>
                          Mettre à jour le mot de passe
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Lien de retour */}
                  <div className="text-center mt-4 sm:mt-6">
                    <Link
                      href="/login"
                      className="inline-flex items-center gap-2 text-[#f24c74] hover:text-[#e03e5c] font-semibold transition-colors text-sm sm:text-base"
                    >
                      <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                      Retour à la connexion
                    </Link>
                  </div>
                </div>
              </div>

              {/* Section de droite - Promotion */}
              <div className="lg:w-[450px] xl:w-[550px] bg-gradient-to-r from-[#f24c74] to-[#f67773] p-6 sm:p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden">
                {/* Slider d'images en arrière-plan */}
                <div className="absolute inset-0">
                  <div className="w-full h-full bg-[url('/assets/images/suv.png')] bg-cover bg-center bg-no-repeat opacity-20 animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#f24c74]/80 to-[#f67773]/80"></div>
                </div>

                {/* Contenu avec z-index */}
                <div className="relative z-10">
                  <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">
                      Sécurisez votre compte
                    </h2>
                    <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                      Créez un mot de passe fort pour protéger votre compte et
                      vos données personnelles.
                    </p>

                    <div className="space-y-4 sm:space-y-6">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon
                            icon="mdi:shield-lock"
                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          />
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-semibold text-sm sm:text-base">
                            Protection maximale
                          </h3>
                          <p className="text-white/70 text-xs sm:text-sm">
                            Votre compte sera protégé par un mot de passe
                            sécurisé
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon
                            icon="mdi:lock-reset"
                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          />
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-semibold text-sm sm:text-base">
                            Réinitialisation simple
                          </h3>
                          <p className="text-white/70 text-xs sm:text-sm">
                            Processus en quelques étapes simples
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon
                            icon="mdi:account-check"
                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          />
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-semibold text-sm sm:text-base">
                            Accès immédiat
                          </h3>
                          <p className="text-white/70 text-xs sm:text-sm">
                            Retour à votre compte instantanément
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
