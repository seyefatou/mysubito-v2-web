"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Globe,
  Menu,
  X,
  User,
  MapPin,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

// Props pour personnaliser le header
interface HeaderProps {
  showReturnButton?: boolean;
  returnLink?: string;
  customMenu?: Array<{
    name: string;
    icon: React.ReactNode;
    link: string;
    onClick?: () => void;
  }>;
  isAuth?: boolean;
  userName?: string;
  userEmail?: string;
}

export default function Header({
  showReturnButton = false,
  returnLink = "/",
  customMenu,
  isAuth = false,
  userName = "Fatou...",
  userEmail = "fatouseye@gmail.com",
}: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [language] = useState("FR");
  const [currency] = useState("XOF");
  const [region, setRegion] = useState("Sénégal");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showRegionDropdown, setShowRegionDropdown] = useState(false);
  const [isLoadingLocation, setIsLoadingLocation] = useState(true);

  const regions = useMemo(
    () => [
      { code: "SN", name: "Sénégal", flag: "🇸🇳" },
      { code: "CI", name: "Côte d'Ivoire", flag: "🇨🇮" },
    ],
    []
  );

  console.log(returnLink);

  // Fonction pour obtenir la région par code pays
  const getRegionByCode = useCallback(
    (countryCode: string) => {
      const region = regions.find((reg) => reg.code === countryCode);
      return region ? region.name : "Sénégal";
    },
    [regions]
  );

  // Menu par défaut ou personnalisé
  const defaultMenu: Array<{
    name: string;
    icon: React.ReactNode | null;
    link: string;
    onClick?: () => void;
  }> = [
    {
      name: "Accueil",
      icon: null,
      link: "/",
    },
    {
      name: "Transfert-Aeroport",
      icon: (
        <Image
          src="/assets/icons/airplane.png"
          alt="airplane"
          width={20}
          height={20}
          className="sm:w-6 sm:h-6"
        />
      ),
      link: "/transfert-aeroport",
    },
    {
      name: "Inter-Villes",
      icon: (
        <Image
          src="/assets/icons/car.png"
          alt="car"
          width={20}
          height={20}
          className="sm:w-6 sm:h-6"
        />
      ),
      link: "/inter-villes",
    },
  ];

  // Si showReturnButton est true, créer un menu avec juste le bouton retour
  const returnMenu = [
    {
      name: "Retour",
      icon: <ArrowLeft className="w-5 h-5" />,
      link: "#", // On utilisera onClick au lieu du link
      onClick: () => router.back(),
    },
  ];

  const menu = showReturnButton ? returnMenu : customMenu || defaultMenu;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Récupérer la localisation du client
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
                  const detectedRegion = getRegionByCode(countryCode);
                  setRegion(detectedRegion);
                  console.log("Région détectée par GPS:", detectedRegion);
                } else {
                  throw new Error("Erreur API géocodage");
                }
              } catch (geoError) {
                console.log("Erreur géocodage, utilisation de l'IP:", geoError);
                await detectByIP();
              }
              setIsLoadingLocation(false);
            },
            async (error) => {
              console.log(
                "Géolocalisation refusée, utilisation de l'IP:",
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
      } catch (error) {
        console.log("Erreur de détection de localisation:", error);
        setIsLoadingLocation(false);
      }
    };

    const detectByIP = async () => {
      try {
        // Utiliser l'API ipapi.co pour détecter le pays par IP
        const response = await fetch("https://ipapi.co/json/", {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();
          const countryCode = data.country_code;
          const detectedRegion = getRegionByCode(countryCode);
          setRegion(detectedRegion);
          console.log("Région détectée par IP:", detectedRegion);
        } else {
          throw new Error("Erreur API IP");
        }
        setIsLoadingLocation(false);
      } catch (error) {
        console.log("Erreur de détection par IP:", error);
        setIsLoadingLocation(false);
      }
    };

    detectUserLocation();
  }, [getRegionByCode]);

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

  return (
    <header
      className={`fixed top-0 left-0 w-full h-44 z-50 transition-all duration-300 ${
        isScrolled ? "bg-transparent" : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between lg:pl-10 py-2 sm:py-0 h-16 sm:h-[64px]">
        {/* Logo */}
        <div className="text-lg sm:text-xl font-semibold text-black flex items-center gap-1 ml-4 lg:ml-0">
          <span>Mysubito</span>
          <span className="text-xs sm:text-sm font-normal">.net</span>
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
            <div className="relative z-10 flex items-center ml-16 sm:ml-20 h-full p-8 sm:p-12">
              {/* Menu à gauche */}
              <nav className="flex gap-2 sm:gap-4">
                {menu.map((item, index) =>
                  item.onClick ? (
                    <button
                      key={index}
                      onClick={item.onClick}
                      className={`flex items-center gap-1 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm ${
                        pathname === item.link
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
                    </button>
                  ) : (
                    <Link
                      key={index}
                      href={item.link}
                      className={`flex items-center gap-1 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm ${
                        pathname === item.link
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
                  )
                )}
              </nav>

              {/* Zone droite */}
              <div className="flex items-center gap-2 sm:gap-4 ml-auto">
                {/* Sélecteur de région */}
                <div className="relative">
                  <div
                    className="flex items-center gap-1 text-xs sm:text-sm text-black cursor-pointer hover:text-[#f24c74] transition-colors"
                    onClick={() => setShowRegionDropdown(!showRegionDropdown)}
                  >
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">
                      {isLoadingLocation ? "Détection..." : region}
                    </span>
                    <span className="sm:hidden">
                      {isLoadingLocation ? "..." : region.substring(0, 3)}
                    </span>
                    <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>

                  {/* Dropdown des régions */}
                  {showRegionDropdown && (
                    <div className="absolute top-full z-50 left-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 min-w-[180px] sm:min-w-[200px]">
                      {regions.map((reg) => (
                        <button
                          key={reg.code}
                          onClick={() => {
                            setRegion(reg.name);
                            setShowRegionDropdown(false);
                          }}
                          className={`w-full px-3 sm:px-4 py-2 text-left text-xs sm:text-sm hover:bg-gray-50 flex items-center gap-2 ${
                            region === reg.name
                              ? "bg-[#f24c74] text-white"
                              : "text-gray-700"
                          } ${reg.code === regions[0].code ? "rounded-t-lg" : ""} ${reg.code === regions[regions.length - 1].code ? "rounded-b-lg" : ""}`}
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

                <div className="flex items-center gap-1 text-xs sm:text-sm text-black cursor-pointer hover:text-[#f24c74] transition-colors">
                  <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">{language}</span>
                  <span className="sm:hidden">FR</span>
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <div className="flex items-center gap-1 text-xs sm:text-sm text-black cursor-pointer hover:text-[#f24c74] transition-colors">
                  <span className="hidden sm:inline">{currency}</span>
                  <span className="sm:hidden">XOF</span>
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                {isAuth ? (
                  <div className="flex items-center px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white ml-2 sm:ml-4">
                    <User className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                    <div className="flex flex-col text-left leading-tight max-w-[80px] sm:max-w-[120px] overflow-hidden">
                      <span className="text-xs sm:text-sm font-bold truncate">
                        {userName}
                      </span>
                      <span className="text-xs truncate hidden sm:inline">
                        {userEmail}
                      </span>
                    </div>
                    <ChevronDown className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                ) : (
                  <button
                    onClick={() => router.push("/login")}
                    className="flex items-center px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white ml-2 sm:ml-4 hover:opacity-90 transition-opacity"
                  >
                    <User className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                    <span className="text-xs sm:text-sm font-medium">
                      Se connecter
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden bg-white border border-gray-300 rounded-full p-1.5 sm:p-2 shadow-sm mr-4"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          ) : (
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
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
            {menu.map((item, index) =>
              item.onClick ? (
                <button
                  key={index}
                  onClick={() => {
                    item.onClick?.();
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                    pathname === item.link
                      ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                      : "text-black hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </button>
              ) : (
                <Link
                  key={index}
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                    pathname === item.link
                      ? "bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white"
                      : "text-black hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              )
            )}
          </nav>

          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-1 text-sm">
                <Globe className="w-4 h-4" />
                <span>{language}</span>
                <ChevronDown className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1 text-sm">
                <span>{currency}</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            {/* Sélecteur de région mobile */}
            <div className="mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <MapPin className="w-4 h-4" />
                <span>
                  Région: {isLoadingLocation ? "Détection..." : region}
                </span>
              </div>
              <div className="mt-2 flex gap-2">
                {regions.map((reg) => (
                  <button
                    key={reg.code}
                    onClick={() => {
                      setRegion(reg.name);
                    }}
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs ${
                      region === reg.name
                        ? "bg-[#f24c74] text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <span>{reg.flag}</span>
                    <span>{reg.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {isAuth ? (
              <div className="flex items-center px-4 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg">
                <User className="w-5 h-5 mr-3" />
                <div className="flex flex-col text-left text-sm">
                  <span className="font-bold truncate max-w-[120px]">
                    {userName.replace("...", " Seye")}
                  </span>
                  <span className="text-xs opacity-80 truncate max-w-[120px]">
                    {userEmail}
                  </span>
                </div>
              </div>
            ) : (
              <button
                onClick={() => router.push("/login")}
                className="w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-[#f24c74] to-[#f67773] text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                <User className="w-5 h-5 mr-2" />
                <span className="font-medium">Se connecter</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
