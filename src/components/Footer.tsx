import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Footer() {
  const [selectedCountry, setSelectedCountry] = useState("Sénégal");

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

  const gallery = [
    "/assets/images/mosquee.jpg",
    "/assets/images/image1.png",
    "/assets/images/image2.png",
    "/assets/images/image3.png",
    "/assets/images/image4.png",
    "/assets/images/image5.png",
    "/assets/images/image6.png",
  ];

  return (
    <footer className="bg-white relative text-white">
      <div className="bg-black">
        <svg
          width="1063"
          height="30"
          viewBox="0 0 1063 30"
          fill="none"
          className=" bottom-0 left-0 w-full  self-center"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.51079 1.66096e-05C-50.7163 -1.25717e-05 760 1.3279e-05 760 1.3279e-05L760 30C760 30 255.008 30 169.741 30C84.4745 30 112.096 7.66888e-05 2.51079 1.66096e-05Z"
            fill="#F0EFEF"
          />
          <path
            d="M1060.49 1.3893e-05C1113.72 -1.52883e-05 303 1.05629e-05 303 1.05629e-05L303 30C303 30 807.992 30 893.259 30C978.525 30 950.904 7.39723e-05 1060.49 1.3893e-05Z"
            fill="#F0EFEF"
          />
        </svg>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center justify-center">
          {/* Bloc gauche : Newsletter */}
          <div className="flex flex-col items-center">
            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-center">
              Ne manquez rien !
            </h2>
            <p className="text-sm sm:text-base text-gray-300 mb-4 sm:mb-6 max-w-md text-center">
              Recevez nos offres, bons plans et infos sur les services de
              transfert directement par email.
            </p>
            <form className="flex flex-col sm:flex-row w-full max-w-md mb-3 gap-2 sm:gap-0">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-3 py-2 rounded bg-white text-black focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#f24c74] hover:bg-pink-600 px-5 py-2 rounded-full font-medium sm:ml-2"
              >
                Envoyer
              </button>
            </form>
            <p className="text-xs sm:text-sm text-gray-400 max-w-md text-center">
              Vous pouvez vous désinscrire à tout moment. Consultez notre{" "}
              <a href="/privacy" className="text-pink-400 underline">
                politique de confidentialité
              </a>
              .
            </p>
          </div>
          {/* Bloc droit : Destinations tendance */}
          <div className="flex flex-col items-center text-center">
            <h2 className="text-xl sm:text-2xl font-bold mb-2">
              Destinations tendance
            </h2>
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

        {/* Bande d’images en bas */}
        <div className="flex overflow-x-auto">
          {gallery.map((img, i) => (
            <div
              key={i}
              className="relative w-[14.28%] min-w-[100px] h-24 sm:h-32 md:h-40 flex-shrink-0"
            >
              <Image
                src={img}
                alt={`Gallery ${i}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/*  "contact & social" */}
      <div className=" mt-10  py-6 px-6  mx-auto flex flex-col md:flex-row justify-between items-center text-gray-300">
        {/* Logo + slogan + contact */}
        <div className="flex flex-col items-start space-y-3 mb-6 md:mb-0">
          <div className="flex items-center space-x-2">
            {/* Logo rond rose */}
            <div className=" rounded-full  flex items-center justify-center">
              <Image
                src="/assets/logo/logo_subito.png"
                alt="Logo"
                width={100}
                height={100}
              />
            </div>
            <span className="font-semibold text-black text-lg ">Mysubito</span>
          </div>
          <p className="text-sm max-w-xs text-black">
            Plongez dans les recommandations locales pour une expérience
            authentique.
          </p>
          <div className=" mt-10">
            <div className="flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                className=" text-black mr-2"
                viewBox="0 0 56 56"
              >
                <path
                  fill="currentColor"
                  d="M28 51.906c13.055 0 23.906-10.851 23.906-23.906c0-13.078-10.875-23.906-23.93-23.906C14.899 4.094 4.095 14.922 4.095 28c0 13.055 10.828 23.906 23.906 23.906m-6.117-18.07c-5.813-5.79-9.516-13.172-5.133-17.555c.258-.258.539-.515.797-.773c1.336-1.266 2.625-1.195 3.773.422l3.047 4.336c1.031 1.5.773 2.343-.328 3.515l-.961 1.055c-.351.328-.21.773-.047 1.055c.446.843 1.711 2.343 3.07 3.703c1.407 1.406 2.836 2.601 3.727 3.093c.328.188.797.235 1.102-.046l1.007-.961c1.125-1.102 2.04-1.383 3.493-.352a319 319 0 0 0 4.43 3.094c1.476 1.078 1.827 2.414.327 3.773c-.257.258-.492.54-.75.797c-4.382 4.36-11.742.656-17.554-5.156"
                />
              </svg>
              <div className="flex items-center space-x-2 text-sm text-black">
                <span>Besoin d’aide? Contactez nous</span>
              </div>
            </div>
            <a
              href="tel:+221772598089"
              className="text-[#F24B74] font-bold text-lg hover:underline"
            >
              +221 78 136 36 35
            </a>
          </div>
        </div>
      </div>

      {/* Bas de page */}
      <div className="border-t border-gray-700 mt-6 py-3 sm:py-4 px-4 sm:px-6  mx-auto text-black text-xs flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
        <span>
          © {new Date().getFullYear()} MySubito . Tout droits réservé
        </span>
        <div className="font-semibold flex items-center  gap-2 ">
          Suivez nous
          <div className="flex gap-2">
            <a href="https://www.linkedin.com/company/subitointernational">
              <Icon
                icon="akar-icons:linkedin-v1-fill"
                className=" "
                width="24"
                height="24"
              />
            </a>
            <a href="https://instagram.com/subito_international">
              <Icon icon="simple-icons:instagram" width="24" height="24" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
