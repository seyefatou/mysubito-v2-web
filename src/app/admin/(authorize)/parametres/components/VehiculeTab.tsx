"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Car,
  Edit,
  Plus,
  Upload,
  X,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { vehiculeService, Vehicule } from "@/lib/vehiculeService";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";

const categories = [
  { value: "Standard", label: "Standard" },
  { value: "Monospace", label: "Monospace" },
  { value: "Monospace +", label: "Monospace +" },
  { value: "Minibus", label: "Minibus" },
  { value: "Van", label: "Van" },
];

const transmissions = [
  { value: "AUTO", label: "Automatique" },
  { value: "MANUAL", label: "Manuelle" },
];

export default function VehiculeTab() {
  const [loading, setLoading] = useState(false);
  const [vehicules, setVehicules] = useState<Vehicule[]>([]);
  const [totalVehicules, setTotalVehicules] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);

  const [search, setSearch] = useState("");
  const [filterStatut, setFilterStatut] = useState<string>("");
  const [filterCategorie, setFilterCategorie] = useState<string>("");
  const [filterTransmission, setFilterTransmission] = useState<string>("");
  const [filterClimatisation, setFilterClimatisation] = useState<
    boolean | null
  >(null);

  const [isEditing, setIsEditing] = useState(false);
  const [selectedVehicule, setSelectedVehicule] = useState<Vehicule | null>(
    null
  );
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const [formData, setFormData] = useState<Vehicule>({
    marque: "",
    model: "",
    transmission: "AUTO",
    nombrePlace: 4,
    petitBagage: 1,
    grandBagage: 1,
    statut: "ACTIVE",
    ordre: 0,
    image: [],
    categorie: "Standard",
    climatisation: true,
  });

  const fetchVehicules = useCallback(async () => {
    try {
      setLoading(true);
      const response = await vehiculeService.getVehicules({
        search,
        page: currentPage,
        pageSize: itemsPerPage,
        statut: filterStatut || undefined,
        categorie: filterCategorie || undefined,
        transmission: filterTransmission || undefined,
        climatisation: filterClimatisation ?? undefined,
      });
      setVehicules(response.data.list);
      setTotalVehicules(response.data.total);
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors du chargement des véhicules");
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    itemsPerPage,
    search,
    filterStatut,
    filterCategorie,
    filterTransmission,
    filterClimatisation,
  ]);

  useEffect(() => {
    fetchVehicules();
  }, [fetchVehicules]);

  const totalPages = Math.ceil(totalVehicules / itemsPerPage) || 1;

  const handleInputChange = (
    field: keyof Vehicule,
    value: string | number | boolean | string[]
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value as never,
    }));
  };

  const handleEdit = (v: Vehicule) => {
    setSelectedVehicule(v);
    setFormData({
      id: v.id,
      marque: v.marque,
      model: v.model,
      transmission: v.transmission,
      nombrePlace: v.nombrePlace,
      petitBagage: v.petitBagage,
      grandBagage: v.grandBagage,
      statut: v.statut,
      ordre: v.ordre,
      image: v.image || [],
      categorie: v.categorie,
      climatisation: Boolean(v.climatisation),
    });
    setUploadedImages(v.image || []);
    setIsEditing(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const fileArray = Array.from(files);

    for (const file of fileArray) {
      if (!file.type.startsWith("image/")) {
        toast.error("Seuls les fichiers images sont autorisés");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("La taille du fichier ne doit pas dépasser 5MB");
        return;
      }
    }

    if (isEditing && selectedVehicule?.id) {
      try {
        setLoading(true);
        const response = await vehiculeService.uploadImages(
          selectedVehicule.id,
          fileArray
        );
        if (response.status === 200 || response.status === 201) {
          toast.success("Images uploadées avec succès");
          await fetchVehicules();
        } else {
          toast.error(response.message || "Erreur lors de l'upload des images");
        }
      } catch {
        toast.error("Erreur lors de l'upload des images");
      } finally {
        setLoading(false);
      }
    } else {
      const tempImages = fileArray.map((file) => URL.createObjectURL(file));
      setUploadedImages((prev) => [...prev, ...tempImages]);
      toast.success(`${fileArray.length} image sélectionnée`);
    }
  };

  const removeImage = async (index: number) => {
    if (isEditing && selectedVehicule?.id) {
      const imageToDelete = uploadedImages[index];
      try {
        setLoading(true);
        const response = await vehiculeService.deleteImages(
          selectedVehicule.id,
          [imageToDelete]
        );
        if (response.status === 200) {
          toast.success("Image supprimée avec succès");
          setUploadedImages((prev) => prev.filter((_, i) => i !== index));
        } else {
          toast.error(
            response.message || "Erreur lors de la suppression de l'image"
          );
        }
      } catch {
        toast.error("Erreur lors de la suppression de l'image");
      } finally {
        setLoading(false);
      }
    } else {
      setUploadedImages((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEditing && selectedVehicule?.id) {
        const response = await vehiculeService.updateVehicule(
          selectedVehicule.id,
          formData
        );
        if (response.status === 200) {
          toast.success("Véhicule mis à jour avec succès");
          await fetchVehicules();
        } else {
          toast.error(response.message || "Erreur lors de la mise à jour");
        }
      } else {
        const response = await vehiculeService.createVehicule({
          ...formData,
          image: [],
        });
        if (response.status === 201) {
          toast.success("Véhicule créé avec succès");
          if (uploadedImages.length > 0 && response.data.id) {
            try {
              const imageFiles = await Promise.all(
                uploadedImages.map(async (imageUrl) => {
                  const r = await fetch(imageUrl);
                  const b = await r.blob();
                  return new File([b], `image-${Date.now()}.jpg`, {
                    type: "image/jpeg",
                  });
                })
              );
              await vehiculeService.uploadImages(response.data.id, imageFiles);
            } catch {
              toast.error("Erreur lors de l'upload des images");
            }
          }
          await fetchVehicules();
        } else {
          toast.error(response.message || "Erreur lors de la création");
        }
      }

      setFormData({
        marque: "",
        model: "",
        transmission: "AUTO",
        nombrePlace: 4,
        petitBagage: 1,
        grandBagage: 1,
        statut: "ACTIVE",
        ordre: 0,
        image: [],
        categorie: "Standard",
        climatisation: true,
      });
      setUploadedImages([]);
      setIsEditing(false);
      setSelectedVehicule(null);
    } catch {
      toast.error("Erreur lors de l'opération");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async (vehicule: Vehicule) => {
    if (!vehicule.id) return;
    const newStatus = vehicule.statut === "ACTIVE" ? "DEACTIVATED" : "ACTIVE";
    try {
      setLoading(true);
      const response = await vehiculeService.updateStatus(
        vehicule.id,
        newStatus
      );
      if (response.status === 200) {
        toast.success("Statut mis à jour");
        setVehicules((prev) =>
          prev.map((v) =>
            v.id === vehicule.id ? { ...v, statut: newStatus } : v
          )
        );
      } else {
        toast.error(
          response.message || "Erreur lors de la mise à jour du statut"
        );
      }
    } catch {
      toast.error("Erreur lors de la mise à jour du statut");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVehicule = async (vehicule: Vehicule) => {
    if (!vehicule.id) return;
    const confirmed = window.confirm(
      `Supprimer le véhicule ${vehicule.marque} ${vehicule.model} ?`
    );
    if (!confirmed) return;
    try {
      setLoading(true);
      const response = await vehiculeService.deleteVehicule(vehicule.id);
      if (response.status === 200) {
        toast.success("Véhicule supprimé");
        await fetchVehicules();
      } else {
        toast.error(response.message || "Erreur lors de la suppression");
      }
    } catch {
      toast.error("Erreur lors de la suppression");
    } finally {
      setLoading(false);
    }
  };

  const onResetFilters = () => {
    setSearch("");
    setFilterStatut("");
    setFilterCategorie("");
    setFilterTransmission("");
    setFilterClimatisation(null);
    setCurrentPage(1);
    fetchVehicules();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Car className="w-5 h-5" />
              Flotte de véhicules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-3 mb-4 bg-gray-50 p-4 border border-gray-200 rounded-lg">
              <div className="md:col-span-2">
                <Label htmlFor="search" className="text-sm font-medium">
                  Recherche
                </Label>
                <Input
                  id="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Rechercher (marque, modèle)"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Statut</Label>
                <Select
                  value={filterStatut === "" ? "all" : filterStatut}
                  onValueChange={(v) => {
                    setFilterStatut(v === "all" ? "" : v);
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tous" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="ACTIVE">Actif</SelectItem>
                    <SelectItem value="DEACTIVATED">Inactif</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium">Catégorie</Label>
                <Select
                  value={filterCategorie === "" ? "all" : filterCategorie}
                  onValueChange={(v) => {
                    setFilterCategorie(v === "all" ? "" : v);
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Toutes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    {categories.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium">Transmission</Label>
                <Select
                  value={filterTransmission === "" ? "all" : filterTransmission}
                  onValueChange={(v) => {
                    setFilterTransmission(v === "all" ? "" : v);
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Toutes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    {transmissions.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium">Climatisation</Label>
                <Select
                  value={
                    filterClimatisation === null
                      ? "all"
                      : filterClimatisation
                        ? "yes"
                        : "no"
                  }
                  onValueChange={(v) => {
                    setFilterClimatisation(v === "all" ? null : v === "yes");
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tous" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="yes">Oui</SelectItem>
                    <SelectItem value="no">Non</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button variant="outline" onClick={onResetFilters}>
                  Réinitialiser
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {vehicules.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-medium">
                        {v.marque} {v.model}
                      </h3>
                      <Badge
                        variant={
                          v.statut === "ACTIVE" ? "default" : "secondary"
                        }
                      >
                        {v.statut === "ACTIVE" ? "Actif" : "Inactif"}
                      </Badge>
                      <Badge variant="outline">{v.categorie}</Badge>
                      <Badge variant="outline">
                        {v.transmission === "AUTO" ? "Auto" : "Manuelle"}
                      </Badge>
                      {v.climatisation ? (
                        <Badge variant="outline">Clim</Badge>
                      ) : null}
                    </div>
                    <div className="text-sm text-gray-500 space-y-1">
                      <p>
                        {v.nombrePlace} places • {v.petitBagage} petits bagages
                        (10Kg) • {v.grandBagage} grands bagages (23Kg)
                      </p>
                      {Array.isArray(v.image) && v.image.length > 0 && (
                        <div className="flex gap-2">
                          {v.image.slice(0, 3).map((img, index) => (
                            <div
                              key={index}
                              className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden relative group"
                            >
                              <Image
                                src={img}
                                alt={`Image ${index + 1}`}
                                className="w-full h-full object-cover"
                                width={100}
                                height={100}
                              />
                              <button
                                type="button"
                                onClick={() => v.id && handleEdit(v)}
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-black/10"
                                aria-label="Voir"
                              />
                            </div>
                          ))}
                          {v.image.length > 3 && (
                            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                              <span className="text-xs text-gray-500">
                                +{v.image.length - 3}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(v)}
                      disabled={loading}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStatusToggle(v)}
                      disabled={loading}
                      className={
                        v.statut === "ACTIVE"
                          ? "text-red-600 border-red-600"
                          : "text-green-600 border-green-600"
                      }
                    >
                      {v.statut === "ACTIVE" ? (
                        <X className="w-4 h-4" />
                      ) : (
                        <CheckCircle className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteVehicule(v)}
                      disabled={loading}
                      className="text-red-600 border-red-600"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mt-6 pt-4 border-t">
              <div className="text-sm text-gray-500">
                Affichage {(currentPage - 1) * itemsPerPage + 1}-
                {Math.min(currentPage * itemsPerPage, totalVehicules)} sur{" "}
                {totalVehicules} véhicules
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    currentPage > 1 && setCurrentPage(currentPage - 1)
                  }
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8 h-8 p-0"
                    >
                      {page}
                    </Button>
                  )
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    currentPage < totalPages && setCurrentPage(currentPage + 1)
                  }
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {isEditing ? (
                <Edit className="w-5 h-5" />
              ) : (
                <Plus className="w-5 h-5" />
              )}
              {isEditing ? "Modifier un véhicule" : "Ajouter un véhicule"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="marque">Marque</Label>
                  <Input
                    id="marque"
                    value={formData.marque}
                    onChange={(e) =>
                      handleInputChange("marque", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Modèle</Label>
                  <Input
                    id="model"
                    value={formData.model}
                    onChange={(e) => handleInputChange("model", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Catégorie</Label>
                  <Select
                    value={formData.categorie}
                    onValueChange={(v) => handleInputChange("categorie", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choisir" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((c) => (
                        <SelectItem key={c.value} value={c.value}>
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Transmission</Label>
                  <Select
                    value={formData.transmission}
                    onValueChange={(v) => handleInputChange("transmission", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choisir" />
                    </SelectTrigger>
                    <SelectContent>
                      {transmissions.map((t) => (
                        <SelectItem key={t.value} value={t.value}>
                          {t.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="nombrePlace">Places</Label>
                  <Input
                    id="nombrePlace"
                    type="number"
                    min={1}
                    value={formData.nombrePlace}
                    onChange={(e) =>
                      handleInputChange("nombrePlace", Number(e.target.value))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="petitBagage">Petits bagages</Label>
                  <Input
                    id="petitBagage"
                    type="number"
                    min={0}
                    value={formData.petitBagage}
                    onChange={(e) =>
                      handleInputChange("petitBagage", Number(e.target.value))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="grandBagage">Grands bagages</Label>
                  <Input
                    id="grandBagage"
                    type="number"
                    min={0}
                    value={formData.grandBagage}
                    onChange={(e) =>
                      handleInputChange("grandBagage", Number(e.target.value))
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="ordre">Ordre</Label>
                  <Input
                    id="ordre"
                    type="number"
                    min={0}
                    value={formData.ordre}
                    onChange={(e) =>
                      handleInputChange("ordre", Number(e.target.value))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Statut</Label>
                  <Select
                    value={formData.statut}
                    onValueChange={(v) => handleInputChange("statut", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choisir" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ACTIVE">Actif</SelectItem>
                      <SelectItem value="DEACTIVATED">Inactif</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="climatisation">Climatisation</Label>
                  <Switch
                    id="climatisation"
                    checked={Boolean(formData.climatisation)}
                    onCheckedChange={(checked) =>
                      handleInputChange("climatisation", checked)
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Images</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="vehicle-image-upload"
                  />
                  <label
                    htmlFor="vehicle-image-upload"
                    className="cursor-pointer"
                  >
                    <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">
                      Cliquez pour ajouter des images
                    </p>
                  </label>
                </div>
              </div>

              {uploadedImages.length > 0 && (
                <div className="space-y-2">
                  <Label>Images sélectionnées</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {uploadedImages.map((img, index) => (
                      <div key={index} className="relative">
                        <div className="w-full h-20 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                          <Image
                            src={img}
                            alt={`Image ${index + 1}`}
                            className="w-full h-full object-cover"
                            width={100}
                            height={100}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          disabled={loading}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Button type="submit" disabled={loading} className="flex-1">
                  {isEditing ? "Modifier" : "Ajouter"}
                </Button>
                {isEditing && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsEditing(false);
                      setSelectedVehicule(null);
                      setUploadedImages([]);
                    }}
                  >
                    Annuler
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
