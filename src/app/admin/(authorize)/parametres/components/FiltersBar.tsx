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
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4 bg-gray-50 p-4 border border-gray-200 rounded-lg">
      <div>
        <Label htmlFor="search" className="text-sm font-medium">
          Recherche
        </Label>
        <Input
          id="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Rechercher une ville"
        />
      </div>
      <div>
        <Label htmlFor="filter-pays" className="text-sm font-medium">
          Pays
        </Label>
        <Select
          value={filterPays === "" ? "all" : filterPays}
          onValueChange={(value) =>
            onFilterPaysChange(value === "all" ? "" : value)
          }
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
          onValueChange={(value) =>
            onFilterStatutChange(value === "all" ? "" : value)
          }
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
          onValueChange={(value) => {
            if (value === "all") onFilterIsAeroportChange(null);
            else onFilterIsAeroportChange(value === "yes");
          }}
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
          onClick={onResetFilters}
        >
          Réinitialiser
        </Button>
      </div>
    </div>
  );
}
