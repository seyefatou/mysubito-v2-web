"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Map,
  Plus,
  Edit,
  Upload,
  X,
  Save,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { toast } from "sonner";
import { cartographieService, Ville } from "@/lib/catographieService";

export default function CartographieTab() {
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedVille, setSelectedVille] = useState<Ville | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [search, setSearch] = useState("");
  const [scope, setScope] = useState<string>("");
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusToUpdate, setStatusToUpdate] = useState<{
    villeId: number;
    villeName: string;
    currentStatus: string;
    newStatus: string;
  } | null>(null);

  const [villes, setVilles] = useState<Ville[]>([]);
  const [totalVilles, setTotalVilles] = useState(0);
  const [totalActiveVilles, setTotalActiveVilles] = useState(0);

  const fetchVilles = async () => {
    try {
      setLoading(true);
      const response = await cartographieService.getVilles({
        search,
        scope: scope === "all" ? undefined : scope || undefined,
        page: currentPage,
        pageSize: itemsPerPage,
      });

      setVilles(response.data.list);
      setTotalVilles(response.data.total);
      setTotalActiveVilles(response.data.active);
    } catch (error) {
      console.error("Erreur lors de la récupération des rôles:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Erreur lors de la récupération des rôles"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVilles();
  }, [currentPage, itemsPerPage, search, scope]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    isAeroport: false,
    statut: "ACTIVE",
  });

  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileArray = Array.from(files);

      // Validation des fichiers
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

      // Si on est en mode édition, on peut uploader directement
      if (isEditing && selectedVille) {
        try {
          setLoading(true);
          const response = await cartographieService.uploadImages(
            selectedVille.id,
            fileArray
          );

          if (response.status === 200 || response.status === 201) {
            toast.success(response.message || "Images uploadées avec succès");
            await fetchVilles(); // Recharger la liste pour voir les nouvelles images
          } else {
            toast.error(
              response.message || "Erreur lors de l'upload des images"
            );
          }
        } catch (error) {
          console.error("Erreur lors de l'upload:", error);
          toast.error("Erreur lors de l'upload des images");
        } finally {
          setLoading(false);
        }
      } else {
        // En mode ajout, on stocke temporairement les fichiers
        try {
          setLoading(true);
          // Simuler un upload temporaire pour l'affichage
          const tempImages = fileArray.map((file) => URL.createObjectURL(file));
          setUploadedImages((prev) => [...prev, ...tempImages]);
          toast.success(`${fileArray.length} image(s) sélectionnée(s)`);
        } catch (error) {
          console.error("Erreur lors de la sélection:", error);
          toast.error("Erreur lors de la sélection des images");
        } finally {
          setLoading(false);
        }
      }
    }
  };

  const removeImage = async (index: number) => {
    // Si on est en mode édition et qu'on a une ville sélectionnée
    if (isEditing && selectedVille) {
      const imageToDelete = uploadedImages[index];
      try {
        setLoading(true);
        const response = await cartographieService.deleteImages(
          selectedVille.id,
          [imageToDelete]
        );

        if (response.status === 200) {
          toast.success("Image supprimée avec succès");
          // Mettre à jour directement l'état local
          setUploadedImages((prev) => prev.filter((_, i) => i !== index));
          // Mettre à jour aussi la ville sélectionnée
          setSelectedVille((prev) =>
            prev
              ? {
                  ...prev,
                  image: prev.image.filter((img) => img !== imageToDelete),
                }
              : null
          );
        } else {
          toast.error(
            response.message || "Erreur lors de la suppression de l'image"
          );
        }
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        toast.error("Erreur lors de la suppression de l'image");
      } finally {
        setLoading(false);
      }
    } else {
      // En mode ajout, supprimer seulement de la liste temporaire
      setUploadedImages((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditing && selectedVille) {
        // Mise à jour
        const villeData = {
          ...formData,
          image:
            uploadedImages.length > 0 ? uploadedImages : selectedVille.image,
        };

        const response = await cartographieService.updateVille(
          selectedVille.id,
          villeData
        );
        if (response.status === 200) {
          toast.success(response.message || "Ville mise à jour avec succès");
          await fetchVilles(); // Recharger la liste
        } else {
          toast.error(
            response.message || "Erreur lors de la mise à jour de la ville"
          );
        }
      } else {
        // Ajout
        const newVilleData = {
          ...formData,
          image: [], // On commence avec un tableau vide
        };

        const response = await cartographieService.createVille(newVilleData);
        if (response.status === 201) {
          toast.success(response.message || "Ville ajoutée avec succès");

          // Si on a des images temporaires, les uploader maintenant
          if (uploadedImages.length > 0) {
            try {
              const villeId = response.data.id;
              // Convertir les URLs temporaires en fichiers
              const imageFiles = await Promise.all(
                uploadedImages.map(async (imageUrl) => {
                  const response = await fetch(imageUrl);
                  const blob = await response.blob();
                  return new File([blob], `image-${Date.now()}.jpg`, {
                    type: "image/jpeg",
                  });
                })
              );

              const uploadResponse = await cartographieService.uploadImages(
                villeId,
                imageFiles
              );
              if (
                uploadResponse.status === 200 ||
                uploadResponse.status === 201
              ) {
                toast.success("Images uploadées avec succès");
              }
            } catch (error) {
              console.error("Erreur lors de l'upload des images:", error);
              toast.error("Erreur lors de l'upload des images");
            }
          }

          await fetchVilles(); // Recharger la liste
        } else {
          toast.error(response.message || "Erreur lors de l'ajout de la ville");
        }
      }

      // Reset form
      setFormData({
        name: "",
        description: "",
        isAeroport: false,
        statut: "ACTIVE",
      });
      setUploadedImages([]);
      setIsEditing(false);
      setSelectedVille(null);
    } catch (error) {
      toast.error("Erreur lors de l'opération");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (ville: Ville) => {
    setSelectedVille(ville);
    setFormData({
      name: ville.name,
      description: ville.description || "",
      isAeroport: ville.isAeroport,
      statut: ville.statut,
    });
    setUploadedImages(ville.image);
    setIsEditing(true);
  };

  const handleDeleteImage = async (villeId: number, imageUrl: string) => {
    try {
      setLoading(true);
      const response = await cartographieService.deleteImages(villeId, [
        imageUrl,
      ]);

      if (response.status === 200) {
        toast.success("Image supprimée avec succès");
        await fetchVilles(); // Recharger la liste
      } else {
        toast.error(
          response.message || "Erreur lors de la suppression de l'image"
        );
      }
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      toast.error("Erreur lors de la suppression de l'image");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setSelectedVille(null);
    setFormData({
      name: "",
      description: "",
      isAeroport: false,
      statut: "ACTIVE",
    });
    setUploadedImages([]);
  };

  // Calculs de pagination
  const totalPages = Math.ceil(totalVilles / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleStatusChange = (ville: Ville, newStatus: string) => {
    setStatusToUpdate({
      villeId: ville.id,
      villeName: ville.name,
      currentStatus: ville.statut,
      newStatus: newStatus,
    });
    setShowStatusModal(true);
  };

  const confirmStatusUpdate = async () => {
    if (!statusToUpdate) return;

    try {
      setLoading(true);
      const response = await cartographieService.updateStatus(
        statusToUpdate.villeId,
        statusToUpdate.newStatus
      );

      if (response.status === 200) {
        toast.success("Statut mis à jour avec succès");
        // Mettre à jour directement la liste des villes
        setVilles((prev) =>
          prev.map((ville) =>
            ville.id === statusToUpdate.villeId
              ? { ...ville, statut: statusToUpdate.newStatus }
              : ville
          )
        );
        // Mettre à jour aussi la ville sélectionnée si c'est la même
        setSelectedVille((prev) =>
          prev && prev.id === statusToUpdate.villeId
            ? {
                ...prev,
                statut: statusToUpdate.newStatus,
              }
            : prev
        );
      } else {
        toast.error(
          response.message || "Erreur lors de la mise à jour du statut"
        );
      }
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
      toast.error("Erreur lors de la mise à jour du statut");
    } finally {
      setLoading(false);
      setShowStatusModal(false);
      setStatusToUpdate(null);
    }
  };

  const cancelStatusUpdate = () => {
    setShowStatusModal(false);
    setStatusToUpdate(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Tableau des villes - 3/4 de la largeur */}
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Map className="w-5 h-5" />
              Gestion des villes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {villes.map((ville) => (
                <div
                  key={ville.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-medium">{ville.name}</h3>
                      <Badge
                        variant={
                          ville.statut === "ACTIVE" ? "default" : "secondary"
                        }
                      >
                        {ville.statut === "ACTIVE" ? "Inactif" : "Actif"}
                      </Badge>
                      {ville.isAeroport && (
                        <Badge
                          variant="outline"
                          className="bg-blue-50 text-blue-700"
                        >
                          Aéroport
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mb-2">
                      {ville.description}
                    </p>
                    {ville.image.length > 0 && (
                      <div className="flex gap-2">
                        {ville.image.slice(0, 3).map((img, index) => (
                          <div
                            key={index}
                            className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden relative group"
                          >
                            <img
                              src={img}
                              alt={`Image ${index + 1}`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = "none";
                                target.nextElementSibling?.classList.remove(
                                  "hidden"
                                );
                              }}
                            />
                            <span className="text-xs text-gray-500 hidden">
                              IMG
                            </span>
                            {/* Bouton de suppression */}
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
                      onClick={() => handleEdit(ville)}
                      disabled={loading}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleStatusChange(
                          ville,
                          ville.statut === "ACTIVE" ? "DEACTIVATED" : "ACTIVE"
                        )
                      }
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
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <div className="text-sm text-gray-500">
                  Affichage {(currentPage - 1) * itemsPerPage + 1}-
                  {Math.min(currentPage * itemsPerPage, totalVilles)} sur{" "}
                  {totalVilles} villes
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePreviousPage}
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
                        onClick={() => handlePageChange(page)}
                        className="w-8 h-8 p-0"
                      >
                        {page}
                      </Button>
                    )
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Formulaire - 1/4 de la largeur */}
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {isEditing ? (
                <Edit className="w-5 h-5" />
              ) : (
                <Plus className="w-5 h-5" />
              )}
              {isEditing ? "Modifier la ville" : "Ajouter une ville"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom de la ville</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Nom de la ville"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  placeholder="Description de la ville"
                  rows={3}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="isAeroport">Est un aéroport</Label>
                <Switch
                  id="isAeroport"
                  checked={formData.isAeroport}
                  onCheckedChange={(checked) =>
                    handleInputChange("isAeroport", checked)
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="statut">Statut</Label>
                <select
                  id="statut"
                  value={formData.statut}
                  onChange={(e) => handleInputChange("statut", e.target.value)}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="ACTIVE">Actif</option>
                  <option value="DEACTIVATED">Inactif</option>
                </select>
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
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">
                      Cliquez pour ajouter des images
                    </p>
                  </label>
                </div>
              </div>

              {/* Images uploadées */}
              {uploadedImages.length > 0 && (
                <div className="space-y-2">
                  <Label>Images sélectionnées</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {uploadedImages.map((img, index) => (
                      <div key={index} className="relative">
                        <div className="w-full h-20 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                          <img
                            src={img}
                            alt={`Image ${index + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = "none";
                              target.nextElementSibling?.classList.remove(
                                "hidden"
                              );
                            }}
                          />
                          <span className="text-xs text-gray-500 hidden">
                            IMG {index + 1}
                          </span>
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
                  <Save className="w-4 h-4 mr-2" />
                  {loading
                    ? "Sauvegarde..."
                    : isEditing
                      ? "Modifier"
                      : "Ajouter"}
                </Button>
                {isEditing && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                  >
                    Annuler
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Statistiques de couverture */}
      <div className="lg:col-span-4">
        <Card>
          <CardHeader>
            <CardTitle>Statistiques de couverture</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-600">
                  {totalVilles}
                </div>
                <div className="text-sm text-gray-600">Totales</div>
              </div>

              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {totalActiveVilles}
                </div>
                <div className="text-sm text-gray-600">Actives</div>
              </div>

              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {villes.filter((v) => v.isAeroport).length}
                </div>
                <div className="text-sm text-gray-600">Aéroports</div>
              </div>

              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {villes.filter((v) => v.isAeroport).length}
                </div>
                <div className="text-sm text-gray-600">Sénégal</div>
              </div>

              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {villes.filter((v) => v.isAeroport).length}
                </div>
                <div className="text-sm text-gray-600">Côte d&apos;Ivoire</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AlertDialog de confirmation pour le changement de statut */}
      <AlertDialog open={showStatusModal} onOpenChange={setShowStatusModal}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              Confirmer le changement de statut
            </AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir modifier le statut de cette ville ?
            </AlertDialogDescription>
          </AlertDialogHeader>

          {statusToUpdate && (
            <div className="bg-gray-50 rounded-lg p-4 my-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Ville :
                </span>
                <span className="text-sm font-semibold">
                  {statusToUpdate.villeName}
                </span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Statut actuel :
                </span>
                <Badge
                  variant={
                    statusToUpdate.currentStatus === "ACTIVE"
                      ? "default"
                      : "secondary"
                  }
                >
                  {statusToUpdate.currentStatus === "ACTIVE"
                    ? "Actif"
                    : "Inactif"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Nouveau statut :
                </span>
                <Badge
                  variant={
                    statusToUpdate.newStatus === "ACTIVE"
                      ? "default"
                      : "secondary"
                  }
                >
                  {statusToUpdate.newStatus === "ACTIVE" ? "Actif" : "Inactif"}
                </Badge>
              </div>
            </div>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel onClick={cancelStatusUpdate} disabled={loading}>
              Annuler
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmStatusUpdate}
              disabled={loading}
              className={
                statusToUpdate?.newStatus === "ACTIVE"
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-600 hover:bg-red-700"
              }
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Mise à jour...
                </>
              ) : (
                "Confirmer"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
