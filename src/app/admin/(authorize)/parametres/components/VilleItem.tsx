"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Edit, Trash, X } from "lucide-react";
import type { Ville } from "@/lib/catographieService";
import Image from "next/image";
import { toast } from "sonner";

interface VilleItemProps {
  ville: Ville;
  loading: boolean;
  onEdit: (ville: Ville) => void;
  onDeleteImage: (villeId: number, imageUrl: string) => void;
  onToggleStatus: (ville: Ville, newStatus: string) => void;
  onDelete: (ville: Ville) => void;
}

export function VilleItem({
  ville,
  loading,
  onEdit,
  onDeleteImage,
  onToggleStatus,
  onDelete,
}: VilleItemProps) {
  const handleEdit = () => {
    onEdit(ville);
    toast.info("Édition de la ville", {
      description: `Modification de ${ville.name}`,
    });
  };

  const handleDeleteImage = (villeId: number, imageUrl: string) => {
    onDeleteImage(villeId, imageUrl);
    toast.info("Suppression d'image", {
      description: `Image supprimée de ${ville.name}`,
    });
  };

  const handleDelete = () => {
    onDelete(ville);
    toast.info("Suppression de la ville", {
      description: `Ville supprimée: ${ville.name}`,
    });
  };

  const handleToggleStatus = () => {
    const newStatus = ville.statut === "ACTIVE" ? "DEACTIVATED" : "ACTIVE";
    const statusLabel = newStatus === "ACTIVE" ? "activée" : "désactivée";

    onToggleStatus(ville, newStatus);
    toast.info(`Statut modifié`, {
      description: `${ville.name} a été ${statusLabel}`,
    });
  };
  return (
    <div className="flex items-center justify-between p-4 border rounded-lg">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="font-medium">
            {ville.name} {ville.pays === "Sénégal" ? `🇸🇳` : `🇨🇮`}
          </h3>
          <Badge variant={ville.statut === "ACTIVE" ? "default" : "secondary"}>
            {ville.statut === "ACTIVE" ? "Actif" : "Inactif"}
          </Badge>
          {ville.isAeroport && (
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              Aéroport
            </Badge>
          )}
        </div>
        <p className="text-sm text-gray-500 mb-2">{ville.description}</p>
        {ville.image.length > 0 && (
          <div className="flex gap-2">
            {ville.image.slice(0, 3).map((img, index) => (
              <div
                key={index}
                className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden relative group"
              >
                <Image
                  src={img}
                  alt={`Image ${index + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    target.nextElementSibling?.classList.remove("hidden");
                  }}
                  width={100}
                  height={100}
                />
                <span className="text-xs text-gray-500 hidden">IMG</span>
                <button
                  type="button"
                  onClick={() => handleDeleteImage(ville.id, img)}
                  disabled={loading}
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                  title="Supprimer cette image"
                >
                  ×
                </button>
              </div>
            ))}
            {ville.image.length > 3 && (
              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-xs text-gray-500">
                  +{ville.image.length - 3}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleEdit}
          disabled={loading}
        >
          <Edit className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleToggleStatus}
          disabled={loading}
          className={
            ville.statut === "ACTIVE"
              ? "text-red-600 border-red-600"
              : "text-green-600 border-green-600"
          }
        >
          {ville.statut === "ACTIVE" ? (
            <X className="w-4 h-4" />
          ) : (
            <CheckCircle className="w-4 h-4" />
          )}
        </Button>
        <Button variant="outline" size="sm" onClick={handleDelete}>
          <Trash className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
