"use client";

import React from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import TestimonialSection from "@/components/TestimonialSection";
import Header from "@/components/Header";

export default function HomePage() {
  const router = useRouter();

  const isMaintenance = process.env.NEXT_PUBLIC_ENV;
  if (isMaintenance === "development") {
    router.push("/maintenance");
  }

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      {/* <TestimonialSection /> */}
    </div>
  );
}
