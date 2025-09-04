"use client";

import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function FooterV2() {
  const [selectedCountry, setSelectedCountry] = useState("Sénégal");
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  // Charger le pays initial depuis localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("selectedCountry");
      if (stored) {
        if (stored.startsWith("{")) {
          const data = JSON.parse(stored);
          if (data?.name) setSelectedCountry(data.name);
        } else if (stored.trim().length > 0) {
          setSelectedCountry(stored.trim());
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Écouter les changements de pays
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "selectedCountry") {
        try {
          if (e.newValue) {
            if (e.newValue.startsWith("{")) {
              const data = JSON.parse(e.newValue);
              if (data?.name) setSelectedCountry(data.name);
            } else if (e.newValue.trim().length > 0) {
              setSelectedCountry(e.newValue.trim());
            }
          }
        } catch {
          // ignore
        }
      }
    };

    const handleCountryChange = () => {
      try {
        const stored = localStorage.getItem("selectedCountry");
        if (stored) {
          if (stored.startsWith("{")) {
            const data = JSON.parse(stored);
            if (data?.name) setSelectedCountry(data.name);
          } else if (stored.trim().length > 0) {
            setSelectedCountry(stored.trim());
          }
        }
      } catch {
        // ignore
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("countryChanged", handleCountryChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("countryChanged", handleCountryChange);
    };
  }, []);

  // Vérifier si le footer est visible
  useEffect(() => {
    const checkFooterVisibility = () => {
      const footer = document.querySelector("footer");
      if (footer) {
        const rect = footer.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        setIsFooterVisible(isVisible);
      }
    };

    // Vérifier au chargement et au scroll
    checkFooterVisibility();
    window.addEventListener("scroll", checkFooterVisibility);
    window.addEventListener("resize", checkFooterVisibility);

    return () => {
      window.removeEventListener("scroll", checkFooterVisibility);
      window.removeEventListener("resize", checkFooterVisibility);
    };
  }, []);

  // Destinations par pays
  const destinationsByCountry = {
    Sénégal: [
      { name: "AIBD", image: "/assets/images/AIBD.jpg" },
      { name: "DAKAR", image: "/assets/images/monument.jpg" },
      { name: "SAINT-LOUIS", image: "/assets/images/saint_louis.png" },
      { name: "SALY", image: "/assets/images/saly.jpg" },
    ],
    "Côte d'Ivoire": [
      { name: "ABIDJAN", image: "/assets/images/AIBD.jpg" }, // Placeholder
      { name: "YAMOUSSOUKRO", image: "/assets/images/monument.jpg" }, // Placeholder
      { name: "BOUAKÉ", image: "/assets/images/saint_louis.png" }, // Placeholder
      { name: "SAN-PÉDRO", image: "/assets/images/saly.jpg" }, // Placeholder
    ],
  };

  const destinations =
    destinationsByCountry[
      selectedCountry as keyof typeof destinationsByCountry
    ] || destinationsByCountry["Sénégal"];

  // Informations de contact par pays
  const contactInfoByCountry = {
    Sénégal: {
      phone: "+221 78 136 36 35",
      email: "contact@mysubito.net",
      address: "Dakar, Sénégal",
      hours: "24/7",
    },
    "Côte d'Ivoire": {
      phone: "+225 27 22 49 49 49",
      email: "contact@mysubito.net",
      address: "Abidjan, Côte d'Ivoire",
      hours: "24/7",
    },
  };

  const contactInfo =
    contactInfoByCountry[
      selectedCountry as keyof typeof contactInfoByCountry
    ] || contactInfoByCountry["Sénégal"];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Barre de contact en haut */}
      <div className="bg-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Appelez-nous */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon icon="mdi:phone" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Appelez-nous</h3>
                <p className="text-xs text-gray-300">{contactInfo.phone}</p>
              </div>
            </div>

            {/* Envoyez-nous un mail */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon icon="mdi:email" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Envoyez-nous un mail</h3>
                <p className="text-xs text-gray-300">{contactInfo.email}</p>
              </div>
            </div>

            {/* Heures d'ouverture */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon icon="mdi:clock" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">
                  Heures d&apos;ouverture
                </h3>
                <p className="text-xs text-gray-300">{contactInfo.hours}</p>
              </div>
            </div>

            {/* Adresse */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon icon="mdi:map-marker" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Adresse</h3>
                <p className="text-xs text-gray-300">{contactInfo.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer principal */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Informations de l'entreprise */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image
                src="/assets/logo/logo_subito.png"
                alt="MySubito"
                width={40}
                height={40}
              />
              <span className="text-2xl font-bold">MySubito</span>
            </div>
            <div className="text-sm text-gray-300 mt-4 space-y-2 leading-relaxed">
              <p>
                Votre partenaire de mobilité de confiance, spécialisé dans les
                transferts aéroport et trajets inter-villes.
              </p>
              <p>Service premium disponible 24h/24 et 7j/7.</p>
            </div>
            <div className="flex space-x-3">
              <a
                href="https://facebook.com/subitotravel"
                className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center hover:bg-[#f24c74] transition-colors"
              >
                <Icon icon="mdi:facebook" className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://instagram.com/subito_international"
                className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center hover:bg-[#f24c74] transition-colors"
              >
                <Icon icon="mdi:instagram" className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://www.linkedin.com/company/subitointernational"
                className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center hover:bg-[#f24c74] transition-colors"
              >
                <Icon icon="mdi:linkedin" className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-[#f24c74] transition-colors text-sm"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/transfert-aeroport"
                  className="text-gray-300 hover:text-[#f24c74] transition-colors text-sm"
                >
                  Transfert Aéroport
                </Link>
              </li>
              <li>
                <Link
                  href="/inter_villes"
                  className="text-gray-300 hover:text-[#f24c74] transition-colors text-sm"
                >
                  Inter-Villes
                </Link>
              </li>
              <li>
                <Link
                  href="/autres/assistance-visa"
                  className="text-gray-300 hover:text-[#f24c74] transition-colors text-sm"
                >
                  Assistance Voyage
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-300 hover:text-[#f24c74] transition-colors text-sm"
                >
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link
                  href="/terme-condition"
                  className="text-gray-300 hover:text-[#f24c74] transition-colors text-sm"
                >
                  Termes et conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations tendance */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Destinations tendance</h3>
            <p className="text-sm text-gray-300 mb-4 sm:mb-6 max-w-sm">
              Les destinations les plus populaires auprès des voyageurs depuis
              {selectedCountry === "Sénégal"
                ? " le Sénégal"
                : ` la ${selectedCountry}`}
              .
            </p>
            <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full max-w-md">
              {destinations.map((dest, i) => (
                <div
                  key={i}
                  className="relative h-20 bg-gray-800 sm:h-24 md:h-28 w-full rounded-lg overflow-hidden"
                >
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover opacity-35"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-bold text-white text-sm sm:text-base md:text-lg">
                      {dest.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bas de page */}
      <div className="border-t border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} MySubito. Tous droits réservés.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link
                href="/terme-condition"
                className="hover:text-[#f24c74] transition-colors"
              >
                Conditions d&apos;utilisation
              </Link>
              <Link
                href="/privacy"
                className="hover:text-[#f24c74] transition-colors"
              >
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bouton retour en haut */}
      {isFooterVisible && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-[#f24c74] to-[#f67773] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-50"
        >
          <Icon icon="mdi:chevron-up" className="w-6 h-6 text-white" />
        </button>
      )}
    </footer>
  );
}
