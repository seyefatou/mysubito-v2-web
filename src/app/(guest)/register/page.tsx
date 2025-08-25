"use client";

import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
  Check,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import AuthGuard from "@/components/AuthGuard";
import { useAuth } from "@/hooks/useAuth";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState("SN");
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [isLoadingLocation, setIsLoadingLocation] = useState(true);
  const router = useRouter();
  const { register, isLoading } = useAuth();

  const countries = [
    { code: "SN", name: "Sénégal", flag: "🇸🇳", prefix: "+221" },
    { code: "CI", name: "Côte d'Ivoire", flag: "🇨🇮", prefix: "+225" },
  ];

  const getSelectedCountry = () => {
    return countries.find((country) => country.code === selectedCountry);
  };

  // Détecter la localisation du client
  useEffect(() => {
    const detectUserLocation = async () => {
      try {
        // Essayer d'abord avec l'API de géolocalisation
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const { latitude, longitude } = position.coords;

              try {
                // Utiliser l'API de géocodage inverse pour obtenir le pays
                const response = await fetch(
                  `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=fr`
                );

                if (response.ok) {
                  const data = await response.json();
                  const countryCode = data.countryCode;

                  // Mapper le code pays vers notre sélection
                  if (countryCode === "SN") {
                    setSelectedCountry("SN");
                  } else if (countryCode === "CI") {
                    setSelectedCountry("CI");
                  }
                  // Par défaut reste SN si autre pays
                } else {
                  throw new Error("Erreur API géocodage");
                }
              } catch (geoError) {
                console.log("Erreur géocodage, utilisation de l'IP", geoError);
                await detectByIP();
              }
              setIsLoadingLocation(false);
            },
            async (error) => {
              console.log(
                "Géolocalisation refusée, utilisation de l'IP",
                error
              );
              await detectByIP();
            },
            {
              enableHighAccuracy: false,
              timeout: 10000,
              maximumAge: 300000,
            }
          );
        } else {
          console.log("Géolocalisation non supportée, utilisation de l'IP");
          await detectByIP();
        }
      } catch {
        console.log("Erreur de détection de localisation");
        setIsLoadingLocation(false);
      }
    };

    const detectByIP = async () => {
      try {
        // Utiliser l'API ipapi.co pour détecter le pays par IP
        const response = await fetch("https://ipapi.co/json/", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();
          const countryCode = data.country_code;

          // Mapper le code pays vers notre sélection
          if (countryCode === "SN") {
            setSelectedCountry("SN");
          } else if (countryCode === "CI") {
            setSelectedCountry("CI");
          }
          // Par défaut reste SN si autre pays
        } else {
          throw new Error("Erreur API IP");
        }
      } catch (error) {
        console.log("Erreur détection par IP:", error);
      } finally {
        setIsLoadingLocation(false);
      }
    };

    detectUserLocation();
  }, []);

  // Fermer le dropdown quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest(".country-dropdown")) {
        setShowCountryDropdown(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      // Validation des champs
      if (
        !formData.firstName ||
        !formData.lastName ||
        !formData.email ||
        !formData.phone ||
        !formData.address ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        setError("Veuillez remplir tous les champs");
        return;
      }

      if (!acceptedTerms) {
        setError("Veuillez accepter les conditions d'utilisation");
        return;
      }

      if (!isPasswordValid) {
        setError("Le mot de passe doit contenir au moins 8 caractères");
        return;
      }

      if (!isPasswordMatch) {
        setError("Les mots de passe ne correspondent pas");
        return;
      }

      // Préparer les données pour l'API
      const userData = {
        prenom: formData.firstName,
        nom: formData.lastName,
        email: formData.email,
        telephone: `${getSelectedCountry()?.prefix}${formData.phone}`,
        adresse: formData.address,
        password: formData.password,
      };

      // Appel à l'API d'inscription
      await register(userData);

      // Redirection vers la page d'accueil (connexion automatique)
      router.push("/");
    } catch (error: unknown) {
      console.error("Erreur d'inscription:", error);

      // Gestion des erreurs API
      if (error && typeof error === "object") {
        const errorObj = error as Record<string, unknown>;

        // Vérifier les différents formats d'erreur possibles
        if (typeof errorObj.error === "string") {
          setError(errorObj.error);
        } else if (typeof errorObj.message === "string") {
          setError(errorObj.message);
        } else if (errorObj.statusCode === 500) {
          setError("Erreur du serveur. Veuillez réessayer plus tard");
        } else if (errorObj.statusCode === 400) {
          setError("Données invalides. Vérifiez vos informations");
        } else {
          setError("Une erreur inattendue s'est produite");
        }
      } else {
        setError("Erreur de connexion. Vérifiez votre connexion internet");
      }
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isPasswordValid = formData.password.length >= 8;
  const isPasswordMatch = formData.password === formData.confirmPassword;

  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-white relative overflow-hidden">
        {/* Header */}
        <Header />

        {/* Arrière-plan avec motif */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]"></div>
        </div>

        <div className="relative pt-10 z-10 min-h-screen flex items-center justify-center">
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
                  {/* <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex mb-4"></div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                      Créer un compte
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg text-gray-600">
                      Rejoignez Mysubito pour vos voyages
                    </p>
                  </div> */}

                  {/* Formulaire */}
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4 pt-20 sm:space-y-6"
                  >
                    {/* Nom et Prénom */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-2">
                        <label
                          htmlFor="firstName"
                          className="text-gray-700 font-medium text-sm sm:text-base"
                        >
                          Prénom
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                          <input
                            id="firstName"
                            type="text"
                            value={formData.firstName}
                            onChange={(e) =>
                              handleInputChange("firstName", e.target.value)
                            }
                            className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f24c74] focus:border-transparent transition-all text-sm sm:text-base"
                            placeholder="Prénom"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="lastName"
                          className="text-gray-700 font-medium text-sm sm:text-base"
                        >
                          Nom
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                          <input
                            id="lastName"
                            type="text"
                            value={formData.lastName}
                            onChange={(e) =>
                              handleInputChange("lastName", e.target.value)
                            }
                            className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f24c74] focus:border-transparent transition-all text-sm sm:text-base"
                            placeholder="Nom"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-gray-700 font-medium text-sm sm:text-base"
                      >
                        Adresse email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            handleInputChange("email", e.target.value)
                          }
                          className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f24c74] focus:border-transparent transition-all text-sm sm:text-base"
                          placeholder="votre@email.com"
                          required
                        />
                      </div>
                    </div>

                    {/* Téléphone */}
                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="text-gray-700 font-medium text-sm sm:text-base"
                      >
                        Numéro de téléphone
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />

                        {/* Sélecteur de pays */}
                        <div className="country-dropdown absolute left-10 sm:left-12 top-1/2 transform -translate-y-1/2 flex items-center gap-1 z-10">
                          <button
                            type="button"
                            onClick={() =>
                              setShowCountryDropdown(!showCountryDropdown)
                            }
                            className="flex items-center  gap-1 text-xs sm:text-sm font-medium text-gray-700 hover:text-[#f24c74] transition-colors"
                          >
                            {isLoadingLocation ? (
                              <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-gray-300 border-t-[#f24c74] rounded-full animate-spin" />
                            ) : (
                              <span className="text-sm sm:text-lg">
                                {getSelectedCountry()?.flag}
                              </span>
                            )}
                            <span className="hidden sm:inline">
                              {isLoadingLocation
                                ? "..."
                                : getSelectedCountry()?.prefix}
                            </span>
                            <Icon
                              icon="mdi:chevron-down"
                              className="w-3 h-3 sm:w-4 sm:h-4"
                            />
                          </button>

                          {showCountryDropdown && (
                            <div className="absolute z-[9999] top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 min-w-[180px] sm:min-w-[200px]">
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
                                      className={`text-xs sm:text-sm ${
                                        selectedCountry === country.code
                                          ? "text-white/70"
                                          : "text-gray-500"
                                      }`}
                                    >
                                      {country.prefix}
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            handleInputChange("phone", e.target.value)
                          }
                          className="w-full pl-24 sm:pl-32 pr-4 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f24c74] focus:border-transparent transition-all text-sm sm:text-base"
                          placeholder="77 123 45 67"
                          required
                        />
                      </div>
                    </div>

                    {/* Adresse */}
                    <div className="space-y-2 z-10">
                      <label
                        htmlFor="address"
                        className="text-gray-700 font-medium text-sm sm:text-base"
                      >
                        Adresse
                      </label>
                      <div className="relative">
                        <Icon
                          icon="mdi:map-marker"
                          className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400"
                        />
                        <input
                          id="address"
                          type="text"
                          value={formData.address}
                          onChange={(e) =>
                            handleInputChange("address", e.target.value)
                          }
                          className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f24c74] focus:border-transparent transition-all text-sm sm:text-base"
                          placeholder="Ex: Mariste, Dakar"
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
                          className={`w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-4 border rounded-2xl focus:ring-2 focus:ring-[#f24c74] focus:border-transparent outline-none transition-all text-sm sm:text-base ${
                            formData.password
                              ? isPasswordValid
                                ? "bg-gray-50 border-green-300"
                                : "bg-gray-50 border-red-300"
                              : "bg-gray-50 border-gray-200"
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
                          className={`w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-4 border rounded-2xl focus:ring-2 focus:ring-[#f24c74] focus:border-transparent outline-none transition-all text-sm sm:text-base ${
                            formData.confirmPassword
                              ? isPasswordMatch
                                ? "bg-gray-50 border-green-300"
                                : "bg-gray-50 border-red-300"
                              : "bg-gray-50 border-gray-200"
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

                    {/* Conditions d'utilisation */}
                    <div className="space-y-3 sm:space-y-4">
                      <label className="flex items-start space-x-2 sm:space-x-3">
                        <input
                          type="checkbox"
                          checked={acceptedTerms}
                          onChange={(e) => setAcceptedTerms(e.target.checked)}
                          className="w-3 h-3 sm:w-4 sm:h-4 text-[#f24c74] border-gray-300 rounded focus:ring-[#f24c74] mt-1"
                        />
                        <span className="text-xs sm:text-sm text-gray-600">
                          J&apos;accepte les{" "}
                          <Link
                            target="_blank"
                            href="/terme-condition"
                            className="text-[#f24c74] hover:text-[#e03e5c] font-medium"
                          >
                            conditions d&apos;utilisation
                          </Link>{" "}
                          et la{" "}
                          <Link
                            href="/privacy"
                            className="text-[#f24c74] hover:text-[#e03e5c] font-medium"
                          >
                            politique de confidentialité
                          </Link>
                        </span>
                      </label>
                    </div>

                    {/* Bouton d'inscription */}
                    <button
                      type="submit"
                      disabled={
                        isLoading ||
                        !acceptedTerms ||
                        !isPasswordValid ||
                        !isPasswordMatch
                      }
                      className="w-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-semibold py-3 sm:py-4 px-6 rounded-2xl hover:from-[#e03e5c] hover:to-[#e55a59] transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Création en cours...
                        </>
                      ) : (
                        <>
                          Créer mon compte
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

                  {/* Lien de connexion */}
                  <div className="text-center mt-6 sm:mt-8">
                    <span className="text-gray-600 text-sm sm:text-base">
                      Déjà un compte ?{" "}
                    </span>
                    <Link
                      href="/login"
                      className="text-[#f24c74] font-semibold hover:text-[#e03e5c] transition-colors text-sm sm:text-base"
                    >
                      Se connecter
                    </Link>
                  </div>
                </div>
              </div>

              {/* Section de droite - Promotion */}
              <div className="lg:w-[450px] xl:w-[550px] bg-gradient-to-r from-[#f24c74] to-[#f67773] p-6 sm:p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden">
                {/* Slider d'images en arrière-plan */}
                <div className="absolute inset-0">
                  <div className="w-full h-full bg-[url('/assets/images/op.jpg')] bg-cover bg-center bg-no-repeat opacity-20 animate-pulse"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#f24c74]/70 to-[#f67773]/60"></div>
                </div>

                {/* Contenu avec z-index */}
                <div className="relative z-10">
                  <div className="text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">
                      Rejoignez notre communauté
                    </h2>
                    <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                      Créez votre compte et profitez d&apos;une expérience de
                      voyage exceptionnelle avec nos services de transport
                      premium.
                    </p>

                    <div className="space-y-4 sm:space-y-6">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon
                            icon="mdi:check-circle"
                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          />
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-semibold text-sm sm:text-base">
                            Transport sécurisé
                          </h3>
                          <p className="text-white/70 text-xs sm:text-sm">
                            Chauffeurs professionnels et véhicules vérifiés
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon
                            icon="mdi:check-circle"
                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          />
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-semibold text-sm sm:text-base">
                            Réservation facile
                          </h3>
                          <p className="text-white/70 text-xs sm:text-sm">
                            Réservez en quelques clics depuis votre mobile
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon
                            icon="mdi:check-circle"
                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          />
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-semibold text-sm sm:text-base">
                            Prix transparents
                          </h3>
                          <p className="text-white/70 text-xs sm:text-sm">
                            Pas de surprise, prix fixes et clairs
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
