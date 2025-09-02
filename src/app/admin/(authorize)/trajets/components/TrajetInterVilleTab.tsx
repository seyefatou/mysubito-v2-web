"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Route, Plus, Trash2, Edit, X, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import {
  trajetInterVilleService,
  TrajetInterVille,
} from "@/lib/trajetInterVilleService";
import { cartographieService, Ville } from "@/lib/catographieService";
import { vehiculeService, Vehicule } from "@/lib/vehiculeService";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function TrajetInterVilleTab() {
  const [loading, setLoading] = useState(false);

  // Données
  const [trajets, setTrajets] = useState<TrajetInterVille[]>([]);
  const [total, setTotal] = useState(0);
  const [villes, setVilles] = useState<Ville[]>([]);
  const [vehicules, setVehicules] = useState<Vehicule[]>([]);

  // Pagination & filtres
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [search, setSearch] = useState("");
  const [filterStatut, setFilterStatut] = useState<string>("");
  const [filterVilleDepart, setFilterVilleDepart] = useState<string>("");
  const [filterVilleArrivee, setFilterVilleArrivee] = useState<string>("");
  const [filterVehicule, setFilterVehicule] = useState<string>("");

  // Debounce pour la recherche
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Formulaire
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<TrajetInterVille>({
    villeDepartId: 0,
    villeArriveeId: 0,
    vehiculeId: 0,
    prixAllerSimple: 0,
    prixAllerRetour: 0,
    statut: "ACTIVE",
    prixAdresseSupplementaire: 0,
    prixSiegeBebe: 0,
    prixAnimalCompagnie: 0,
  });
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchOptions = useCallback(async () => {
    try {
      const [villesRes, vehiculesRes] = await Promise.all([
        cartographieService.getVilles({ page: 1, pageSize: 100 }),
        vehiculeService.getVehicules({ page: 1, pageSize: 100 }),
      ]);
      setVilles(villesRes.data.list);
      setVehicules(vehiculesRes.data.list);
    } catch (e) {
      console.error(e);
      toast.error("Erreur de chargement des options");
    }
  }, []);

  const fetchTrajets = useCallback(async () => {
    try {
      setLoading(true);
      const response = await trajetInterVilleService.getTrajets({
        search: debouncedSearch,
        page: currentPage,
        pageSize: itemsPerPage,
        statut: filterStatut || undefined,
        villeDepartId: filterVilleDepart
          ? Number(filterVilleDepart)
          : undefined,
        villeArriveeId: filterVilleArrivee
          ? Number(filterVilleArrivee)
          : undefined,
        vehiculeId: filterVehicule ? Number(filterVehicule) : undefined,
      });
      setTrajets(response.data.list);
      setTotal(response.data.total);
    } catch (e) {
      console.error(e);
      toast.error("Erreur lors du chargement des trajets");
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    itemsPerPage,
    debouncedSearch,
    filterStatut,
    filterVilleDepart,
    filterVilleArrivee,
    filterVehicule,
  ]);

  useEffect(() => {
    fetchTrajets();
  }, [
    currentPage,
    itemsPerPage,
    debouncedSearch,
    filterStatut,
    filterVilleDepart,
    filterVilleArrivee,
    filterVehicule,
    fetchTrajets,
  ]);

  // Charger les options au montage du composant
  useEffect(() => {
    fetchOptions();
  }, [fetchOptions]);

  // Reset page quand les filtres changent
  useEffect(() => {
    setCurrentPage(1);
  }, [filterStatut, filterVilleDepart, filterVilleArrivee, filterVehicule]);

  const handleInputChange = (
    field: keyof TrajetInterVille,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value as never }));
  };

  const handleEdit = (t: TrajetInterVille) => {
    setSelectedId(t.id || null);
    setFormData({ ...t });
    setIsEditing(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.villeDepartId ||
      !formData.villeArriveeId ||
      !formData.vehiculeId
    ) {
      toast.error("Veuillez sélectionner les villes et le véhicule");
      return;
    }
    setLoading(true);
    try {
      if (isEditing && selectedId) {
        const res = await trajetInterVilleService.updateTrajet(
          selectedId,
          formData
        );
        if (res.status === 200) toast.success("Trajet mis à jour");
        else toast.error(res.message || "Erreur de mise à jour");
      } else {
        const res = await trajetInterVilleService.createTrajet(formData);
        if (res.status === 201) toast.success("Trajet créé");
        else toast.error(res.message || "Erreur de création");
      }
      await fetchTrajets();
      setIsEditing(false);
      setSelectedId(null);
      setFormData({
        villeDepartId: 0,
        villeArriveeId: 0,
        vehiculeId: 0,
        prixAllerSimple: 0,
        prixAllerRetour: 0,
        statut: "ACTIVE",
        prixAdresseSupplementaire: 0,
        prixSiegeBebe: 0,
        prixAnimalCompagnie: 0,
      });
    } catch {
      toast.error("Erreur lors de l'opération");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (t: TrajetInterVille) => {
    if (!t.id) return;
    const confirmed = window.confirm("Supprimer ce trajet ?");
    if (!confirmed) return;
    try {
      setLoading(true);
      const res = await trajetInterVilleService.deleteTrajet(t.id);
      if (res.status === 200) toast.success("Trajet supprimé");
      else toast.error(res.message || "Erreur lors de la suppression");
      await fetchTrajets();
    } catch {
      toast.error("Erreur lors de la suppression");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async (t: TrajetInterVille) => {
    if (!t.id) return;
    const newStatus = t.statut === "ACTIVE" ? "DEACTIVATED" : "ACTIVE";
    try {
      setLoading(true);
      const res = await trajetInterVilleService.updateStatus(t.id, newStatus);
      if (res.status === 200) {
        toast.success("Statut mis à jour");
        setTrajets((prev) =>
          prev.map((x) => (x.id === t.id ? { ...x, statut: newStatus } : x))
        );
      } else {
        toast.error(res.message || "Erreur lors de la mise à jour du statut");
      }
    } catch {
      toast.error("Erreur lors de la mise à jour du statut");
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(total / itemsPerPage) || 1;

  const onResetFilters = () => {
    setSearch("");
    setFilterStatut("");
    setFilterVilleDepart("");
    setFilterVilleArrivee("");
    setFilterVehicule("");
    setCurrentPage(1);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route className="w-5 h-5" />
              Trajets Inter-villes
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
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Statut</Label>
                <Select
                  value={filterStatut === "" ? "all" : filterStatut}
                  onValueChange={(v) => setFilterStatut(v === "all" ? "" : v)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Tous" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="ACTIVE">Actif</SelectItem>
                    <SelectItem value="DEACTIVATED">Inactif</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium">Ville départ</Label>
                <Select
                  value={filterVilleDepart === "" ? "all" : filterVilleDepart}
                  onValueChange={(v) =>
                    setFilterVilleDepart(v === "all" ? "" : v)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Toutes" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    {villes.map((v) => (
                      <SelectItem key={v.id} value={String(v.id)}>
                        {v.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium">Ville arrivée</Label>
                <Select
                  value={filterVilleArrivee === "" ? "all" : filterVilleArrivee}
                  onValueChange={(v) =>
                    setFilterVilleArrivee(v === "all" ? "" : v)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Toutes" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    {villes.map((v) => (
                      <SelectItem key={v.id} value={String(v.id)}>
                        {v.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium">Véhicule</Label>
                <Select
                  value={filterVehicule === "" ? "all" : filterVehicule}
                  onValueChange={(v) => setFilterVehicule(v === "all" ? "" : v)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Tous" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    {vehicules.map((ve) => (
                      <SelectItem key={ve.id} value={String(ve.id)}>
                        {ve.categorie} - {ve.marque}
                      </SelectItem>
                    ))}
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
              {trajets.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-medium">
                        {villes.find((v) => v.id === t.villeDepartId)?.name ||
                          "—"}{" "}
                        →{" "}
                        {villes.find((v) => v.id === t.villeArriveeId)?.name ||
                          "—"}
                      </h3>
                      <Badge
                        variant={
                          t.statut === "ACTIVE" ? "default" : "secondary"
                        }
                      >
                        {t.statut === "ACTIVE" ? "Actif" : "Inactif"}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-500 space-y-1">
                      <p>
                        Véhicule:{" "}
                        {
                          vehicules.find((v) => v.id === t.vehiculeId)
                            ?.categorie
                        }
                      </p>
                      <p>
                        Aller simple: {t.prixAllerSimple.toLocaleString()} XOF •
                        Aller/retour: {t.prixAllerRetour.toLocaleString()} XOF
                      </p>
                      <p>
                        Adresse suppl.:{" "}
                        {t.prixAdresseSupplementaire.toLocaleString()} XOF •
                        Siège bébé: {(t.prixSiegeBebe || 0).toLocaleString()}{" "}
                        XOF • Animal:{" "}
                        {(t.prixAnimalCompagnie || 0).toLocaleString()} XOF
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(t)}
                      disabled={loading}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStatusToggle(t)}
                      disabled={loading}
                      className={
                        t.statut === "ACTIVE"
                          ? "text-red-600 border-red-600"
                          : "text-green-600 border-green-600"
                      }
                    >
                      {t.statut === "ACTIVE" ? (
                        <X className="w-4 h-4" />
                      ) : (
                        <CheckCircle className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(t)}
                      disabled={loading}
                      className="text-red-600 border-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center gap-2 mt-6">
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
              </div>
            )}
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
              {isEditing ? "Modifier un trajet" : "Ajouter un trajet"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label>Ville de départ</Label>
                  <Select
                    value={
                      formData.villeDepartId
                        ? String(formData.villeDepartId)
                        : "all"
                    }
                    onValueChange={(v) =>
                      handleInputChange(
                        "villeDepartId",
                        v === "all" ? 0 : Number(v)
                      )
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choisir" className="truncate" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Choisir</SelectItem>
                      {villes.map((v) => (
                        <SelectItem key={v.id} value={String(v.id)}>
                          {v.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Ville d&apos;arrivée</Label>
                  <Select
                    value={
                      formData.villeArriveeId
                        ? String(formData.villeArriveeId)
                        : "all"
                    }
                    onValueChange={(v) =>
                      handleInputChange(
                        "villeArriveeId",
                        v === "all" ? 0 : Number(v)
                      )
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choisir" className="truncate" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Choisir</SelectItem>
                      {villes.map((v) => (
                        <SelectItem key={v.id} value={String(v.id)}>
                          {v.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Véhicule</Label>
                  <Select
                    value={
                      formData.vehiculeId ? String(formData.vehiculeId) : "all"
                    }
                    onValueChange={(v) =>
                      handleInputChange(
                        "vehiculeId",
                        v === "all" ? 0 : Number(v)
                      )
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choisir" className="truncate" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Choisir</SelectItem>
                      {vehicules.map((ve) => (
                        <SelectItem key={ve.id} value={String(ve.id)}>
                          {ve.categorie} - {ve.marque}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="prixAllerSimple">
                    Prix Aller Simple (XOF)
                  </Label>
                  <Input
                    id="prixAllerSimple"
                    type="number"
                    min={0}
                    value={formData.prixAllerSimple}
                    onChange={(e) =>
                      handleInputChange(
                        "prixAllerSimple",
                        Number(e.target.value)
                      )
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prixAllerRetour">
                    Prix Aller/Retour (XOF)
                  </Label>
                  <Input
                    id="prixAllerRetour"
                    type="number"
                    min={0}
                    value={formData.prixAllerRetour}
                    onChange={(e) =>
                      handleInputChange(
                        "prixAllerRetour",
                        Number(e.target.value)
                      )
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prixAdresseSupplementaire">
                    Prix Adresse Suppl. (XOF)
                  </Label>
                  <Input
                    id="prixAdresseSupplementaire"
                    type="number"
                    min={0}
                    value={formData.prixAdresseSupplementaire}
                    onChange={(e) =>
                      handleInputChange(
                        "prixAdresseSupplementaire",
                        Number(e.target.value)
                      )
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="prixSiegeBebe">Prix Siège Bébé (XOF)</Label>
                  <Input
                    id="prixSiegeBebe"
                    type="number"
                    min={0}
                    value={formData.prixSiegeBebe || 0}
                    onChange={(e) =>
                      handleInputChange("prixSiegeBebe", Number(e.target.value))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prixAnimalCompagnie">
                    Prix Animal Compagnie (XOF)
                  </Label>
                  <Input
                    id="prixAnimalCompagnie"
                    type="number"
                    min={0}
                    value={formData.prixAnimalCompagnie || 0}
                    onChange={(e) =>
                      handleInputChange(
                        "prixAnimalCompagnie",
                        Number(e.target.value)
                      )
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Statut</Label>
                <Select
                  value={formData.statut}
                  onValueChange={(v) => handleInputChange("statut", v)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choisir" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">Actif</SelectItem>
                    <SelectItem value="DEACTIVATED">Inactif</SelectItem>
                  </SelectContent>
                </Select>
              </div>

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
                      setSelectedId(null);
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
