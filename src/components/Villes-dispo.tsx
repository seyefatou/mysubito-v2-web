"use client";

import React from "react";

// Icône avion
const AirplaneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 flex-shrink-0 text-white"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3z" />
  </svg>
);

export default function VillesDispo() {
  // Couleur des vagues (le fond autour)
  const surroundingColor = "#FFFFFF";

  return (
    <div className="relative w-full bg-gradient-to-r from-[#f24c74] to-[#f67773]">
      {/* Vague en haut */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-[60px] w-full md:h-[100px]"
        >
          <path
            d="M1440,64C1200,64,1080,16,720,16S240,64,0,64V0h1440V64Z"
            fill={surroundingColor}
          ></path>
        </svg>
      </div>

      {/* Contenu */}
      <div className="relative z-9  px-6 py-24 text-center text-white md:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4 flex items-center justify-center gap-x-3 md:gap-x-4">
            <AirplaneIcon />
            <h2 className="text-2xl font-bold md:text-4xl">
              Villes disponibles pour vos transferts
            </h2>
          </div>
          <p className="mx-auto max-w-2xl text-base md:text-lg">
            Nous vous proposons des transferts confortables et sécurisés vers
            plusieurs villes. Que ce soit pour un déplacement professionnel, un
            voyage touristique ou un transfert aéroportuaire, choisissez la
            ville qui correspond à votre besoin et profitez d&apos;un service fiable,
            ponctuel et adapté à vos exigences.
          </p>
        </div>
      </div>

      {/* Vague en bas */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-[50px] w-full md:h-[80px]"
        >
          <path
            d="M1440,64C1200,64,1080,16,720,16S240,64,0,64V0h1440V64Z"
            fill={surroundingColor}
          ></path>
        </svg>
      </div>
    </div>
  );
}
