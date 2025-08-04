"use client";

import React from "react";
import Header from "./Header";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-right-bottom bg-no-repeat"
      style={{
        backgroundImage: "url('/assets/images/header.jpg')",
        backgroundSize: "190%",
      }}
    >
      <Header />

      <div className="flex flex-col max-w-5xl mx-10 pt-4">
        <h1 className="text-8xl font-bold">
          Découvrez votre <br />{" "}
          <span className="text-[#F56D73]">destination</span> de confort
        </h1>
        <p className="text-lg">
          Voyagez l’esprit tranquille vers la ville de votre choix. Nous mettons
          à votre disposition un service de transfert haut de gamme, alliant
          confort, sécurité et ponctualité. Que ce soit pour un trajet court ou
          longue distance, laissez-vous conduire vers votre destination en toute
          sérénité.
        </p>
      </div>
      <div className="absolute inset-0 bg-white opacity-70"></div>
    </section>
  );
}
