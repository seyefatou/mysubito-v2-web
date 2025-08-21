"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type PaysOption = { value: string; label: string; code: string };

interface FiltersBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  filterPays: string;
  onFilterPaysChange: (value: string) => void;
  filterStatut: string;
  onFilterStatutChange: (value: string) => void;
  filterIsAeroport: boolean | null;
  onFilterIsAeroportChange: (value: boolean | null) => void;
  paysOptions: PaysOption[];
  onResetFilters: () => void;
}

export function FiltersBar({
  search,
  onSearchChange,
  filterPays,
  onFilterPaysChange,
  filterStatut,
  onFilterStatutChange,
  filterIsAeroport,
  onFilterIsAeroportChange,
  paysOptions,
  onResetFilters,
}: FiltersBarProps) {
  const handleSearchChange = (value: string) => {
    onSearchChange(value);
    if (value.trim()) {
      toast.info("Recherche en cours...", {
        description: `Recherche pour "${value}"`,
      });
    }
  };

  const handleFilterPaysChange = (value: string) => {
    const newValue = value === "all" ? "" : value;
    onFilterPaysChange(newValue);
    if (newValue) {
      const paysLabel =
        paysOptions.find((p) => p.value === newValue)?.label || newValue;
      toast.info(`Filtre pays appliqué`, {
        description: `Affichage des villes du ${paysLabel}`,
      });
    }
  };

  const handleFilterStatutChange = (value: string) => {
    const newValue = value === "all" ? "" : value;
    onFilterStatutChange(newValue);
    if (newValue) {
      const statutLabel = newValue === "ACTIVE" ? "Actif" : "Inactif";
      toast.info(`Filtre statut appliqué`, {
        description: `Affichage des villes ${statutLabel.toLowerCase()}s`,
      });
    }
  };

  const handleFilterAeroportChange = (value: string) => {
    let newValue: boolean | null = null;
    if (value === "yes") newValue = true;
    else if (value === "no") newValue = false;

    onFilterIsAeroportChange(newValue);
    if (newValue !== null) {
      const aeroportLabel = newValue ? "avec aéroport" : "sans aéroport";
      toast.info(`Filtre aéroport appliqué`, {
        description: `Affichage des villes ${aeroportLabel}`,
      });
    }
  };

  const handleResetFilters = () => {
    onResetFilters();
    toast.success("Filtres réinitialisés", {
      description: "Tous les filtres ont été remis à zéro",
    });
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4 bg-gray-50 p-4 border border-gray-200 rounded-lg">
      <div>
        <Label htmlFor="search" className="text-sm font-medium">
          Recherche
        </Label>
        <Input
          id="search"
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Rechercher une ville"
        />
      </div>
      <div>
        <Label htmlFor="filter-pays" className="text-sm font-medium">
          Pays
        </Label>
        <Select
          value={filterPays === "" ? "all" : filterPays}
          onValueChange={handleFilterPaysChange}
        >
          <SelectTrigger id="filter-pays">
            <SelectValue placeholder="Tous les pays" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            {paysOptions.map((p) => (
              <SelectItem key={p.value} value={p.value}>
                {p.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="filter-statut" className="text-sm font-medium">
          Statut
        </Label>
        <Select
          value={filterStatut === "" ? "all" : filterStatut}
          onValueChange={handleFilterStatutChange}
        >
          <SelectTrigger id="filter-statut">
            <SelectValue placeholder="Tous les statuts" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            <SelectItem value="ACTIVE">Actif</SelectItem>
            <SelectItem value="DEACTIVATED">Inactif</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="filter-aeroport" className="text-sm font-medium">
          Aéroport
        </Label>
        <Select
          value={
            filterIsAeroport === null ? "all" : filterIsAeroport ? "yes" : "no"
          }
          onValueChange={handleFilterAeroportChange}
        >
          <SelectTrigger id="filter-aeroport">
            <SelectValue placeholder="Tous" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            <SelectItem value="yes">Oui</SelectItem>
            <SelectItem value="no">Non</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label htmlFor="reset-filters" className="text-sm font-medium">
          Réinitialiser
        </Label>
        <Button
          variant="outline"
          id="reset-filters"
          className="bg-secondary-100 text-secondary-500 hover:bg-secondary-200 hover:text-secondary-700"
          onClick={handleResetFilters}
        >
          Réinitialiser
        </Button>
      </div>
    </div>
  );
}
