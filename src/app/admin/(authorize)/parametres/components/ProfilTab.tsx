"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { Admin, UpdateProfileRequest, UpdateProfileResponse } from "@/lib/api";
import { formatDateSince } from "@/lib/formatDateSince";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface ProfileEditFormProps {
  admin: Admin;
  onUpdateProfile: (
    data: UpdateProfileRequest
  ) => Promise<UpdateProfileResponse>;
}

export default function ProfilTab({
  admin,
  onUpdateProfile,
}: ProfileEditFormProps) {
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    adresse: "",
    langue: "",
    fuseau: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  useEffect(() => {
    setProfileData({
      nom: admin.nom,
      prenom: admin.prenom,
      email: admin.email,
      telephone: admin.telephone,
      adresse: admin.adresse,
      langue: "Français",
      fuseau: "GMT+0",
    });
  }, [admin]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation des données
    if (!profileData.prenom.trim() || !profileData.nom.trim()) {
      toast.error("Le prénom et le nom sont obligatoires");
      return;
    }

    if (!profileData.email.trim() || !profileData.email.includes("@")) {
      toast.error("Veuillez saisir une adresse email valide");
      return;
    }

    try {
      setLoading(true);
      await onUpdateProfile({
        prenom: profileData.prenom.trim(),
        nom: profileData.nom.trim(),
        email: profileData.email.trim(),
        telephone: profileData.telephone.trim(),
        adresse: profileData.adresse.trim(),
      });
      toast.success("Profil mis à jour avec succès");
    } catch (error) {
      console.error("Erreur lors de la mise à jour du profil:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Erreur lors de la mise à jour du profil"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Informations personnelles */}
      <Card>
        <CardHeader>
          <CardTitle>Informations personnelles</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="prenom">Prénom</Label>
                <Input
                  id="prenom"
                  value={profileData.prenom}
                  onChange={(e) => handleInputChange("prenom", e.target.value)}
                  placeholder="Votre prénom"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nom">Nom</Label>
                <Input
                  id="nom"
                  value={profileData.nom}
                  onChange={(e) => handleInputChange("nom", e.target.value)}
                  placeholder="Votre nom complet"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Adresse email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="votre@email.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="telephone">Téléphone</Label>
                <Input
                  id="telephone"
                  value={profileData.telephone}
                  onChange={(e) =>
                    handleInputChange("telephone", e.target.value)
                  }
                  placeholder="+221 77 123 45 67"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="adresse">Adresse</Label>
                <Input
                  id="adresse"
                  value={profileData.adresse}
                  onChange={(e) => handleInputChange("adresse", e.target.value)}
                  placeholder="Votre adresse"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="langue">Langue préférée</Label>
                <Input
                  id="langue"
                  value={profileData.langue}
                  disabled
                  onChange={(e) => handleInputChange("langue", e.target.value)}
                  placeholder="Français"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fuseau">Fuseau horaire</Label>
                <Input
                  id="fuseau"
                  value={profileData.fuseau}
                  disabled
                  placeholder="GMT+0"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {loading ? "Sauvegarde..." : "Sauvegarder les modifications"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Informations du compte */}
      <Card>
        <CardHeader>
          <CardTitle>Informations du compte</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">Rôle</p>
                <p className="text-sm text-gray-500 uppercase">{admin.role}</p>
              </div>
            </div>

            <Separator />

            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">Membre depuis</p>
                <p className="text-sm text-gray-500 capitalize">
                  {format(new Date(admin.createdAt), "MMMM yyyy", {
                    locale: fr,
                  })}
                </p>
              </div>
            </div>

            <Separator />

            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">Dernière connexion</p>
                <p className="text-sm text-gray-500">
                  {formatDateSince(new Date(admin.updatedAt))}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
