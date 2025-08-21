"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getDetailUrl } from "@/config/bookingEditRoutes";

interface EditBookingHeaderProps {
  type: "airport" | "interCity" | "rental";
  id: string;
  title: string;
  description: string;
}

export function EditBookingHeader({
  type,
  id,
  title,
  description,
}: EditBookingHeaderProps) {
  const handleBack = () => {
    const detailUrl = getDetailUrl(type, id);
    window.location.href = detailUrl;
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <Button variant="outline" onClick={handleBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour aux détails
        </Button>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}
