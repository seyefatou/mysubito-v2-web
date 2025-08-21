"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { getEditUrl } from "@/config/bookingEditRoutes";

interface EditBookingButtonProps {
  type: "airport" | "interCity" | "rental";
  id: string;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  className?: string;
}

export function EditBookingButton({
  type,
  id,
  variant = "default",
  size = "default",
  className = "",
}: EditBookingButtonProps) {
  const router = useRouter();

  const handleEdit = () => {
    const editUrl = getEditUrl(type, id);
    router.push(editUrl);
  };

  return (
    <Button
      onClick={handleEdit}
      variant={variant}
      size={size}
      className={className}
    >
      <Edit className="w-4 h-4 mr-2" />
      Modifier
    </Button>
  );
}
