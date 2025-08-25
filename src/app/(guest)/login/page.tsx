"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { useAuth } from "@/hooks/useAuth";
import AuthGuard from "@/components/AuthGuard";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [loginMethod, setLoginMethod] = useState<"email" | "phone">("email");
  const [selectedCountry, setSelectedCountry] = useState("SN");
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [error, setError] = useState<string>("");
  const router = useRouter();
  const { login, isLoading } = useAuth();

  const countries = [
    { code: "SN", name: "Sénégal", flag: "🇸🇳", prefix: "+221" },
    { code: "CI", name: "Côte d'Ivoire", flag: "🇨🇮", prefix: "+225" },
  ];

  const getSelectedCountry = () => {
    return countries.find((country) => country.code === selectedCountry);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      // Validation des champs
      if (!formData.username || !formData.password) {
        setError("Veuillez remplir tous les champs");
        return;
      }

      // Préparer le username avec l'indicatif si c'est un numéro de téléphone
      let usernameToSend = formData.username;
      if (loginMethod === "phone") {
        const selectedCountryData = getSelectedCountry();
        if (selectedCountryData) {
          // Ajouter l'indicatif au numéro de téléphone
          usernameToSend = selectedCountryData.prefix + formData.username;
        }
      }

      // Appel à l'API de connexion via le hook useAuth
      await login(usernameToSend, formData.password);

      // Redirection vers la page d'accueil
      router.push("/");
    } catch (error: unknown) {
      console.error("Erreur de connexion:", error);

      if (error && typeof error === "object" && "error" in error) {
        setError((error as { error: string }).error);
      } else if (error && typeof error === "object" && "message" in error) {
        setError((error as { message: string }).message);
      } else if (error && typeof error === "object" && "statusCode" in error) {
        // Gestion des erreurs HTTP spécifiques
        const statusCode = (error as { statusCode: number }).statusCode;
        if (statusCode === 401) {
          setError("Email ou mot de passe incorrect");
        } else if (statusCode === 500) {
          setError("Erreur du serveur. Veuillez réessayer plus tard");
        } else {
          setError("Erreur de connexion. Veuillez vérifier vos identifiants");
        }
      } else {
        setError("Erreur de connexion. Vérifiez votre connexion internet");
      }
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-white relative overflow-hidden">
        {/* Header */}
        <Header />

        {/* Arrière-plan avec motif */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        </div>

        <div className="relative pt-10 z-10 min-h-screen flex items-center justify-center ">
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
                    <div className="inline-flex mb-4"></div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                      Bon retour
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg text-gray-600">
                      Veuillez saisir vos informations de compte
                    </p>
                  </div>

                  {/* Sélecteur de méthode de connexion */}
                  <div className="mb-4 sm:mb-6">
                    <div className="bg-gray-100 p-1 rounded-2xl flex">
                      <button
                        type="button"
                        onClick={() => setLoginMethod("email")}
                        className={`flex-1 flex items-center justify-center gap-1 sm:gap-2 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl font-medium transition-all duration-300 text-sm sm:text-base ${
                          loginMethod === "email"
                            ? "bg-white text-[#f24c74] shadow-lg"
                            : "text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        <Icon
                          icon="mdi:email-outline"
                          className="w-4 h-4 sm:w-5 sm:h-5"
                        />
                        <span className="hidden sm:inline">Email</span>
                        <span className="sm:hidden">Email</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLoginMethod("phone")}
                        className={`flex-1 flex items-center justify-center gap-1 sm:gap-2 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl font-medium transition-all duration-300 text-sm sm:text-base ${
                          loginMethod === "phone"
                            ? "bg-white text-[#f24c74] shadow-lg"
                            : "text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        <Icon
                          icon="mdi:phone-outline"
                          className="w-4 h-4 sm:w-5 sm:h-5"
                        />
                        <span className="hidden sm:inline">Téléphone</span>
                        <span className="sm:hidden">Tél</span>
                      </button>
                    </div>
                  </div>

                  {/* Formulaire */}
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 sm:space-y-6"
                  >
                    {/* Email ou Téléphone */}
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-gray-700 font-medium text-sm sm:text-base"
                      >
                        {loginMethod === "email"
                          ? "Email"
                          : "Numéro de téléphone"}
                      </label>
                      <div className="relative">
                        {loginMethod === "email" ? (
                          <Mail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                        ) : (
                          <Icon
                            icon="mdi:phone"
                            className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400"
                          />
                        )}

                        {loginMethod === "phone" && (
                          <div className="absolute left-10 sm:left-12 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setShowCountryDropdown(!showCountryDropdown)
                              }
                              className="flex items-center gap-1 text-xs sm:text-sm font-medium text-gray-700 hover:text-[#f24c74] transition-colors"
                            >
                              <span className="text-sm sm:text-lg">
                                {getSelectedCountry()?.flag}
                              </span>
                              <span className="hidden sm:inline">
                                {getSelectedCountry()?.prefix}
                              </span>
                              <Icon
                                icon="mdi:chevron-down"
                                className="w-3 h-3 sm:w-4 sm:h-4"
                              />
                            </button>

                            {showCountryDropdown && (
                              <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-50 min-w-[180px] sm:min-w-[200px]">
                                {countries.map((country) => (
                                  <button
                                    key={country.code}
                                    type="button"
                                    onClick={() => {
                                      setSelectedCountry(country.code);
                                      setShowCountryDropdown(false);
                                    }}
                                    className={`w-full px-3 sm:px-4 py-2 sm:py-3 text-left hover:bg-gray-50 flex items-center gap-2 sm:gap-3 transition-all text-sm sm:text-base ${
                                      selectedCountry === country.code
                                        ? "bg-[#f24c74] text-white"
                                        : "text-gray-700"
                                    }`}
                                  >
                                    <span className="text-sm sm:text-lg">
                                      {country.flag}
                                    </span>
                                    <div>
                                      <div className="font-medium">
                                        {country.name}
                                      </div>
                                      <div
                                        className={`text-xs sm:text-sm ${selectedCountry === country.code ? "text-white/70" : "text-gray-500"}`}
                                      >
                                        {country.prefix}
                                      </div>
                                    </div>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        <input
                          id="username"
                          type={loginMethod === "email" ? "email" : "tel"}
                          value={formData.username}
                          onChange={(e) =>
                            handleInputChange("username", e.target.value)
                          }
                          className={`w-full py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f24c74] focus:border-transparent transition-all text-sm sm:text-base ${
                            loginMethod === "phone"
                              ? "pl-24 sm:pl-32"
                              : "pl-10 sm:pl-12"
                          } pr-4`}
                          placeholder={
                            loginMethod === "email"
                              ? "exemple@gmail.com"
                              : "77 123 45 67"
                          }
                          required
                        />
                      </div>
                    </div>

                    {/* Mot de passe */}
                    <div className="space-y-2">
                      <label
                        htmlFor="password"
                        className="text-gray-700 font-medium text-sm sm:text-base"
                      >
                        Mot de passe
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
                          className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f24c74] focus:border-transparent transition-all text-sm sm:text-base"
                          placeholder="Entrez votre mot de passe"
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
                    </div>

                    {/* Options */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                      <label className="flex items-center space-x-2 text-gray-600 text-sm sm:text-base">
                        <input
                          type="checkbox"
                          className="w-3 h-3 sm:w-4 sm:h-4 text-[#f24c74] border-gray-300 rounded focus:ring-[#f24c74]"
                        />
                        <span>Rester connecté</span>
                      </label>
                      <Link
                        href="/forgot-password"
                        className="text-[#f24c74] underline text-sm sm:text-base hover:text-[#e03e5c] transition-colors"
                      >
                        Mot de passe oublié ?
                      </Link>
                    </div>

                    {/* Bouton de connexion */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-semibold py-3 sm:py-4 px-6 rounded-2xl hover:from-[#e03e5c] hover:to-[#e55a59] transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Connexion en cours...
                        </>
                      ) : (
                        <>
                          Se connecter
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Affichage des erreurs */}
                  {error && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-red-600 text-sm">{error}</p>
                    </div>
                  )}

                  {/* Lien d'inscription */}
                  <div className="text-center mt-6 sm:mt-8">
                    <span className="text-gray-600 text-sm sm:text-base">
                      Vous n&apos;avez pas de compte ?{" "}
                    </span>
                    <Link
                      href="/register"
                      className="text-[#f24c74] font-semibold hover:text-[#e03e5c] transition-colors text-sm sm:text-base"
                    >
                      S&apos;inscrire
                    </Link>
                  </div>
                </div>
              </div>

              {/* Section de droite - Témoignage et promotion */}
              <div className="lg:w-[450px] xl:w-[550px] bg-gradient-to-r from-[#f24c74] to-[#f67773] p-6 sm:p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden">
                {/* Slider d'images en arrière-plan */}
                <div className="absolute inset-0">
                  <div className="w-full h-full bg-[url('/assets/images/op.jpg')] bg-cover bg-center bg-no-repeat animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#f24c74]/80 to-[#f67773]/70"></div>
                </div>

                {/* Contenu avec z-index */}
                <div className="relative z-10">
                  {/* Témoignage */}
                  <div className="mb-6 sm:mb-8">
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">
                      Ce que disent nos clients
                    </h2>

                    <div className="relative">
                      <div className="text-4xl sm:text-6xl text-white/30 mb-3 sm:mb-4">
                        &quot;
                      </div>
                      <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                        &quot;Mysubito a rendu mon expérience de voyage fluide
                        et confortable. Le service est fiable et les chauffeurs
                        sont professionnels.&quot;
                      </p>
                      <div className="mb-3 sm:mb-4">
                        <p className="text-white font-semibold text-sm sm:text-base">
                          Fatou Seye
                        </p>
                        <p className="text-white/70 text-xs sm:text-sm">
                          Voyageuse régulière
                        </p>
                      </div>

                      {/* Navigation des témoignages */}
                      <div className="flex space-x-2">
                        <button className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 border border-white/30 rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-all">
                          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                        <button className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 border border-white/30 rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-all">
                          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Promotion */}
                  <div className="bg-white/20 rounded-2xl p-4 sm:p-6 border border-white/30">
                    <h3 className="text-white font-bold text-base sm:text-lg mb-2 sm:mb-3">
                      Obtenez votre trajet parfait et votre expérience de voyage
                    </h3>
                    <p className="text-white/80 text-xs sm:text-sm mb-3 sm:mb-4">
                      Soyez parmi les premiers à découvrir la façon la plus
                      simple de réserver votre transport à travers le Sénégal.
                    </p>

                    {/* Avatars des utilisateurs */}
                    <div className="flex items-center">
                      <div className="flex -space-x-2">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/30 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          F
                        </div>
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/30 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          M
                        </div>
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/30 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          A
                        </div>
                      </div>
                      <span className="text-white/70 text-xs sm:text-sm ml-2 sm:ml-3">
                        +2 autres utilisateurs
                      </span>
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
