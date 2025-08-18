import Image from "next/image";

export default function Footer() {
  const destinations = [
    { name: "AIBD", image: "/assets/images/AIBD.jpg" },
    { name: "DAKAR", image: "/assets/images/monument.jpg" },
    { name: "SAINT-LOUIS", image: "/assets/images/saint_louis.png" },
    { name: "SALY", image: "/assets/images/saly.jpg" },
    { name: "TAMBACOUNDA", image: "/assets/images/tamba.jpg" },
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
    <footer className="bg-white text-white">
      <div className="bg-black">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 items-center justify-center">
          {/* Bloc gauche : Newsletter */}
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-bold mb-4 mr-60">Ne manquez rien !</h2>
            <p className="text-gray-300 mb-6 max-w-md">
              Recevez nos offres, bons plans et infos sur les services de
              transfert directement par email.
            </p>
            <form className="flex w-full max-w-md mb-3">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-3 py-2 rounded bg-white text-black focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#f24c74] hover:bg-pink-600 px-5 py-2 rounded-full font-medium ml-8"
              >
                Envoyer
              </button>
            </form>
            <p className="text-sm text-gray-400 max-w-md">
              Vous pouvez vous désinscrire à tout moment. Consultez notre{" "}
              <a href="#" className="text-pink-400 underline">
                politique de confidentialité
              </a>
              .
            </p>
          </div>
          {/* Bloc droit : Destinations tendance */}
          <div className="flex flex-col items-center text-center">
            <h2 className="text-2xl font-bold mb-2">Destinations tendance</h2>
            <p className="text-gray-300 mb-6 text-sm max-w-sm">
              Les destinations les plus populaires auprès des voyageurs depuis
              le Sénégal.
            </p>
            <div className="grid grid-cols-2 gap-3 w-full max-w-md">
              {destinations.map((dest, i) => (
                <div
                  key={i}
                  className="relative h-28 w-full rounded-lg overflow-hidden"
                >
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-bold text-white text-lg">
                      {dest.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bande d’images en bas */}
        <div className="flex">
          {gallery.map((img, i) => (
            <div key={i} className="relative w-[14.28%] h-40">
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
                priority
                unoptimized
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
      <div className="border-t border-gray-700 mt-6 py-4 px-6 max-w-7xl mx-auto text-black text-xs flex justify-between">
        <span>© 2025 MySubito . Tout droits réservé</span>
        <span className="font-semibold cursor-pointer hover:underline">
          Suivez nous
        </span>
      </div>
    </footer>
  );
}
