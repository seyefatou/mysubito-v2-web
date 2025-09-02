"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, Globe, X, User, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { Icon } from "@iconify/react/dist/iconify.js";
import { authService, User as UserType } from "@/lib/auth-service";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  // const [language] = useState("FR");
  // const [currency] = useState("XOF");
  const [region, setRegion] = useState("Sénégal");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showRegionDropdown, setShowRegionDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showOthersDropdown, setShowOthersDropdown] = useState(false);
  const [_isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [isAuth, setIsAuth] = useState(false);

  const regions = [
    { code: "SN", name: "Sénégal", flag: "🇸🇳" },
    { code: "CI", name: "Côte d'Ivoire", flag: "🇨🇮" },
  ];

  // Fonction pour obtenir la région par code pays
  const _getRegionByCode = (countryCode: string) => {
    const region = regions.find((reg) => reg.code === countryCode);
    return region ? region.name : "Sénégal";
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const checkAuth = () => {
      const user = authService.getCurrentUser();
      const authenticated = authService.isAuthenticated();
      setCurrentUser(user);
      setIsAuth(authenticated);
    };

    checkAuth();

    // Écouter les changements de localStorage
    const handleStorageChange = () => {
      checkAuth();
    };

    // Écouter l'événement de déconnexion
    const handleLogout = () => {
      setCurrentUser(null);
      setIsAuth(false);
      setShowUserDropdown(false);
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("auth:logout", handleLogout);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("auth:logout", handleLogout);
    };
  }, []);

  // Fermer les menus déroulants quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;

      // Ne pas fermer si on clique sur le bouton utilisateur ou le popup
      if (
        target.closest(".user-dropdown-trigger") ||
        target.closest(".user-dropdown-menu")
      ) {
        return;
      }

      // Ne pas fermer si on clique sur le sélecteur de région ou son dropdown
      if (
        target.closest(".region-dropdown-trigger") ||
        target.closest(".region-dropdown-menu")
      ) {
        return;
      }

      // Ne pas fermer si on clique sur le menu Autres ou son dropdown
      if (
        target.closest(".others-dropdown-trigger") ||
        target.closest(".others-dropdown-menu")
      ) {
        return;
      }

      setShowRegionDropdown(false);
      setShowUserDropdown(false);
      setShowOthersDropdown(false);
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Récupérer la sélection de pays depuis localStorage
  useEffect(() => {
    const loadSelectedCountry = () => {
      try {
        const selectedCountryData = localStorage.getItem("selectedCountry");
        if (selectedCountryData && selectedCountryData !== "denied") {
          // Vérifier si c'est du JSON valide
          if (selectedCountryData.startsWith("{")) {
            const country = JSON.parse(selectedCountryData);
            if (country && country.name) {
              setRegion(country.name);
              console.log("Pays sélectionné chargé:", country.name);
              return;
            }
          }
        }

        // Si aucun pays n'est sélectionné ou si l'utilisateur a refusé, utiliser Sénégal par défaut
        setRegion("Sénégal");
        console.log(
          "Aucun pays sélectionné ou refusé, utilisation du défaut: Sénégal"
        );
      } catch (error) {
        console.error("Erreur lors du chargement du pays sélectionné:", error);
        setRegion("Sénégal");
      }
    };

    loadSelectedCountry();

    // Écouter les changements de localStorage pour la sélection de pays
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "selectedCountry") {
        loadSelectedCountry();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    // Écouter les événements personnalisés pour les changements de pays
    const handleCountryChange = (e: CustomEvent) => {
      if (e.detail && e.detail.country) {
        setRegion(e.detail.country.name);
      }
    };

    window.addEventListener(
      "countryChanged",
      handleCountryChange as EventListener
    );

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(
        "countryChanged",
        handleCountryChange as EventListener
      );
    };
  }, []);

  // Fermer le dropdown quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showRegionDropdown) {
        const target = event.target as Element;
        if (!target.closest(".relative")) {
          setShowRegionDropdown(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showRegionDropdown]);

  const menu = [
    {
      name: "Accueil",
      icon: null,
      link: "/",
      isActive: pathname === "/",
    },
    {
      name: "Transfert-Aeroport",
      icon: (
        <Icon
          icon="mdi:airport-shuttle"
          width="20"
          height="20"
          className="sm:w-6 sm:h-6"
        />
      ),
      link: "/transfert-aeroport",
      isActive:
        pathname === "/transfert-aeroport" ||
        pathname.startsWith("/transfert-aeroport"),
    },
    {
      name: "Inter-Villes",
      icon: (
        <Icon
          icon="lets-icons:road-fill"
          width="20"
          height="20"
          className="sm:w-6 sm:h-6"
        />
      ),
      link: "/inter_villes",
      isActive:
        pathname === "/inter_villes" || pathname.startsWith("/inter_villes"),
    },
    {
      name: "Autres",
      link: "#",
      isActive:
        pathname === "/autres" || pathname.startsWith("/autres"),
      hasDropdown: true,
    },
  ];

  const othersMenu = [
    {
      name: "Demande d'assistance visa",
      icon: <Icon icon="mdi:passport" className="w-4 h-4 sm:w-5 sm:h-5" />,
      link: "/autres/assistance-visa",
      description: "Aide pour vos démarches de visa"
    }
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full max-sm:bg-gradient-to-bl  max-sm:from-[#f24c74]  max-sm:to-[#f67773]  max-sm:shadow-lg sm:h-4 rounded-b-4xl  z-[9999] transition-all duration-300 ${
        isScrolled ? "bg- " : "bg-"
      }`}
    >
      <div className="flex items-center justify-between lg:pl-10 py-2 sm:py-0 h-16 sm:h-[64px] ">
        {/* Logo */}
        <div className="text-lg sm:text-xl font-semibold text-black flex items-center ">
          <Image
            src="/assets/logo/logo_subito.png"
            alt="Mysubito"
            width={42}
            height={32}
            className="ml-5"
          />
          <span className="hidden sm:inline min-sm:ml-5">Mysubito</span>
          <span className="text-xs sm:text-sm font-normal hidden sm:inline">
            .net
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center w-full max-w-6xl relative">
          {/* SVG Background avec la vraie forme */}
          <div className="relative w-full h-22">
            <svg
              className="absolute inset-0 drop-shadow-lg w-full h-full"
              viewBox="0 0 1463 104"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M1817.08 -4C1595.6 -3.99978 1651.43 104 1479.1 104L286.155 104V103.964L159.056 103.964C77.9574 103.964 104.228 -3.99978 0 -4L1817.08 -4Z"
                fill="white"
              />
            </svg>

            {/* Menu content par-dessus le SVG */}
            <div className="relative z-10 flex items-center justify-between w-full h-full p-8 sm:p-12">
              {/* Menu à gauche */}
              <nav className="flex gap-2 sm:gap-4 ">
                {menu.map((item, index) => (
                  <div key={index} className="relative left-20">
                    {item.hasDropdown ? (
                      <div
                        className="others-dropdown-trigger flex items-center gap-1 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm text-black hover:bg-gradient-to-r hover:from-[#f24c74] hover:to-[#f67773] hover:text-white cursor-pointer transition-all duration-200"
                        onMouseEnter={() => setShowOthersDropdown(true)}
                        onMouseLeave={() => setShowOthersDropdown(false)}
                        onClick={() => setShowOthersDropdown(!showOthersDropdown)}
                      >
                        {/* Pas d'icône, juste le texte */}
                        <span className="hidden sm:inline">{item.name}</span>
                        <span className="sm:hidden">{item.name}</span>
                        <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                      </div>
                    ) : (
                      <Link
                        href={item.link}
                        className={`flex items-center gap-1 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm ${
                          item.isActive
                            ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white font-medium"
                            : "text-black hover:bg-gradient-to-r hover:from-[#f24c74] hover:to-[#f67773] hover:text-white"
                        } transition-all duration-200`}
                      >
                        {item.icon}
                        <span className="hidden sm:inline">{item.name}</span>
                        <span className="sm:hidden">
                          {item.name === "Transfert-Aeroport"
                            ? "Transfert"
                            : item.name === "Inter-Villes"
                              ? "Inter-Villes"
                              : item.name}
                        </span>
                      </Link>
                    )}

                    {/* Dropdown du menu Autres */}
                    {item.hasDropdown && showOthersDropdown && (
                      <div
                        className="others-dropdown-menu absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-50 min-w-[250px] py-2"
                        onMouseEnter={() => setShowOthersDropdown(true)}
                        onMouseLeave={() => setShowOthersDropdown(false)}
                      >
                        {othersMenu.map((otherItem, otherIndex) => (
                          <Link
                            key={otherIndex}
                            href={otherItem.link}
                            className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setShowOthersDropdown(false)}
                          >
                            <span className="mr-3 text-[#f24c74]">
                              {otherItem.icon}
                            </span>
                            <div className="flex flex-col">
                              <span className="font-medium">{otherItem.name}</span>
                              <span className="text-xs text-gray-500">
                                {otherItem.description}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Zone droite - Déplacée vers la fin */}
              <div className="flex items-center gap-2 sm:gap-4">
                {/* Sélecteur de région */}
                <div className="relative">
                  <div
                    className="region-dropdown-trigger flex items-center gap-1 text-xs sm:text-sm text-black cursor-pointer hover:text-[#f24c74] transition-colors"
                    onClick={() => setShowRegionDropdown(!showRegionDropdown)}
                  >
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">{region}</span>
                    <span className="sm:hidden">{region.substring(0, 3)}</span>
                    <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>

                  {/* Dropdown des régions */}
                  {showRegionDropdown && (
                    <div className="region-dropdown-menu absolute top-full z-50 left-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 rounded-t-xl min-w-[180px] sm:min-w-[200px]">
                      {regions.map((reg) => (
                        <button
                          key={reg.code}
                          onClick={() => {
                            const selectedCountry = {
                              id: reg.code === "SN" ? 1 : 2,
                              name: reg.name,
                              code: reg.code,
                              flag: reg.flag,
                              description:
                                reg.code === "SN"
                                  ? "Dakar et ses environs"
                                  : "Abidjan et ses environs",
                              isActive: true,
                            };

                            // Mettre à jour le localStorage
                            localStorage.setItem(
                              "selectedCountry",
                              JSON.stringify(selectedCountry)
                            );

                            // Mettre à jour l'état local
                            setRegion(reg.name);
                            setShowRegionDropdown(false);

                            // Déclencher un événement personnalisé pour notifier les autres composants
                            window.dispatchEvent(
                              new CustomEvent("countryChanged", {
                                detail: { country: selectedCountry },
                              })
                            );

                            console.log(
                              "Pays changé dans le header:",
                              selectedCountry
                            );
                          }}
                          className={`w-full px-3 sm:px-4 py-2 rounded-xl text-left text-xs sm:text-sm hover:bg-gray-50 flex items-center gap-2 ${
                            region === reg.name
                              ? "bg-[#f24c74] text-white"
                              : "text-gray-700"
                          }`}
                        >
                          <span className="text-base sm:text-lg">
                            {reg.flag}
                          </span>
                          <span>{reg.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* <div className="flex items-center gap-1 text-xs sm:text-sm text-black cursor-pointer">
                  <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">{language}</span>
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <div className="flex items-center gap-1 text-xs sm:text-sm text-black cursor-pointer">
                  <span className="hidden sm:inline">{currency}</span>
                  <span className="sm:hidden">XOF</span>
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                </div> */}
                {isAuth && currentUser ? (
                  <div className="relative">
                    <div
                      className="user-dropdown-trigger flex items-center px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white ml-2 sm:ml-4 cursor-pointer hover:from-[#e03e5c] hover:to-[#e55a59] transition-all"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowUserDropdown(!showUserDropdown);
                      }}
                    >
                      <User className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                      <div className="flex flex-col text-left leading-tight max-w-[80px] sm:max-w-[120px] overflow-hidden">
                        <span className="text-xs sm:text-sm font-bold truncate">
                          {currentUser.prenom} {currentUser.nom}
                        </span>
                        <span className="text-xs truncate hidden sm:inline">
                          {currentUser.email}
                        </span>
                      </div>
                      <ChevronDown className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                    </div>

                    {/* Popup utilisateur */}
                    {showUserDropdown && (
                      <div className="user-dropdown-menu absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-50 min-w-[220px]">
                        {/* En-tête avec infos utilisateur */}
                        <div className="px-4 py-3 border-b border-gray-100">
                          <div className="text-sm font-medium text-gray-900">
                            {currentUser.prenom} {currentUser.nom}
                          </div>
                          <div className="text-xs text-gray-500 truncate">
                            {currentUser.email}
                          </div>
                        </div>

                        {/* Options du menu */}
                        <div className="py-1">
                          <Link
                            href="/dashboard"
                            onClick={() => setShowUserDropdown(false)}
                            className="flex items-center w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                          >
                            <Icon
                              icon="mdi:view-dashboard"
                              className="w-4 h-4 mr-3"
                            />
                            Dashboard
                          </Link>

                          <button
                            onClick={() => {
                              // Fermer le menu déroulant
                              setShowUserDropdown(false);

                              // Déconnexion via le service
                              authService.logout();

                              // Mettre à jour l'état local
                              setCurrentUser(null);
                              setIsAuth(false);

                              // Redirection vers la page d'accueil
                              router.push("/");
                            }}
                            className="flex items-center w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Icon icon="mdi:logout" className="w-4 h-4 mr-3" />
                            Se déconnecter
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="flex items-center px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white ml-2 sm:ml-4 hover:from-[#e03e5c] hover:to-[#e55a59] transition-all"
                  >
                    <User className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                    <span className="text-xs sm:text-sm font-medium hidden sm:inline">
                      Se connecter
                    </span>
                    <span className="text-xs sm:text-sm font-medium sm:hidden">
                      Connexion
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden bg-white border border-gray-300 rounded-full max-sm:mr-6 p-1.5 sm:p-2 shadow-sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          ) : (
            <Icon icon="radix-icons:hamburger-menu" width="20" height="20" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className={`lg:hidden px-4 py-4 space-y-2 transition-all duration-300 bg-white shadow-lg ${
            isScrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
          }`}
        >
          <nav className="flex flex-col gap-2">
            {menu.map((item, index) => (
              <div key={index}>
                {item.hasDropdown ? (
                  <div className="flex flex-col">
                    <button
                      onClick={() => setShowOthersDropdown(!showOthersDropdown)}
                      className="flex items-center gap-2 px-4 py-3 rounded-lg text-base font-medium text-black hover:bg-gray-100 transition-colors"
                    >
                      {/* Pas d'icône pour mobile non plus */}
                      <span>{item.name}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${showOthersDropdown ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Sous-menu pour mobile */}
                    {showOthersDropdown && (
                      <div className="pl-8 mt-1 space-y-1">
                        {othersMenu.map((otherItem, otherIndex) => (
                          <Link
                            key={otherIndex}
                            href={otherItem.link}
                            onClick={() => {
                              setIsMobileMenuOpen(false);
                              setShowOthersDropdown(false);
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                          >
                            <span className="text-[#f24c74]">
                              {otherItem.icon}
                            </span>
                            <span>{otherItem.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                      item.isActive
                        ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                        : "text-black hover:bg-gray-100"
                    }`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="border-t border-gray-200 pt-4">
            {/* <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-1 text-sm">
                <Globe className="w-4 h-4" />
                <span>{language}</span>
                <ChevronDown className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1 text-sm">
                <span>{currency}</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div> */}

            {/* Sélecteur de région mobile */}
            <div className="mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <MapPin className="w-4 h-4" />
                <span>Région: {region}</span>
              </div>
            </div>

            {isAuth && currentUser ? (
              <div className="space-y-2">
                <div className="flex items-center px-4 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg">
                  <User className="w-5 h-5 mr-3" />
                  <div className="flex flex-col text-left text-sm">
                    <span className="font-bold truncate max-w-[120px]">
                      {currentUser.prenom} {currentUser.nom}
                    </span>
                    <span className="text-xs opacity-80 truncate max-w-[120px]">
                      {currentUser.email}
                    </span>
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <Icon icon="mdi:view-dashboard" className="w-5 h-5 mr-3" />
                  <span className="font-medium">Dashboard</span>
                </Link>

                <button
                  onClick={() => {
                    // Fermer le menu mobile
                    setIsMobileMenuOpen(false);

                    // Déconnexion via le service
                    authService.logout();

                    // Mettre à jour l'état local
                    setCurrentUser(null);
                    setIsAuth(false);

                    // Redirection vers la page d'accueil
                    router.push("/");
                  }}
                  className="w-full flex items-center px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Icon icon="mdi:logout" className="w-5 h-5 mr-3" />
                  <span className="font-medium">Se déconnecter</span>
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center px-4 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg"
              >
                <User className="w-5 h-5 mr-3" />
                <span className="font-medium">Se connecter</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}