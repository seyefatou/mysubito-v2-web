import Image from "next/image";

export default function Footer() {
  const destinations = [
    { name: "AIBD", image: "/assets/images/AIBD.jpg" },
    { name: "DAKAR", image: "/assets/images/monument.jpg" },
    { name: "SAINT-LOUIS", image: "/assets/images/saint_louis.png" },
    { name: "SALY", image: "/assets/images/saly.jpg" },
    // { name: "TAMBACOUNDA", image: "/assets/images/tamba.jpg" },
  ];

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
        {/* <svg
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
        </svg> */}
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
              <a href="#" className="text-pink-400 underline">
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
              le Sénégal.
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
      <div className=" mt-10 py-6 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-300">
        {/* Logo + slogan + contact */}
        <div className="flex flex-col items-start space-y-3 mb-6 md:mb-0">
          <div className="flex items-center space-x-2">
            {/* Logo rond rose */}
            <div className=" rounded-full w-22 h-8 flex items-center justify-center">
              <Image
                src="/assets/logo/logo_subito.png"
                alt="Logo"
                className="w-70 h-15 mr-10"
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
          <div className="flex items-center space-x-2 text-sm text-black">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 10h1l3 6 4-8 5 10h3"
              />
            </svg>
            <span>Besoin d’aide? Contactez nous</span>
          </div>
          <a
            href="tel:+221772598089"
            className="text-orange-400 font-bold text-lg hover:underline"
          >
            +221 77 259 80 89
          </a>
        </div>
      </div>

      {/* Bas de page */}
      <div className="border-t border-gray-700 mt-6 py-3 sm:py-4 px-4 sm:px-6 max-w-7xl mx-auto text-black text-xs flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
        <span>© 2025 MySubito . Tout droits réservé</span>
        <span className="font-semibold cursor-pointer hover:underline">
          Suivez nous
        </span>
      </div>
    </footer>
  );
}
