"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User } from "lucide-react";

interface ClientInfoFormProps {
  formData: {
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    clientAddress: string;
    clientLicense?: string;
  };
  onInputChange: (field: string, value: string) => void;
  showLicense?: boolean;
}

export function ClientInfoForm({
  formData,
  onInputChange,
  showLicense = false,
}: ClientInfoFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5" />
          Informations Client
        </CardTitle>
        <CardDescription>Modifiez les informations du client</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="clientName">Nom complet *</Label>
            <Input
              id="clientName"
              value={formData.clientName}
              onChange={(e) => onInputChange("clientName", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="clientPhone">Téléphone *</Label>
            <Input
              id="clientPhone"
              value={formData.clientPhone}
              onChange={(e) => onInputChange("clientPhone", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="clientEmail">Email</Label>
            <Input
              id="clientEmail"
              type="email"
              value={formData.clientEmail}
              onChange={(e) => onInputChange("clientEmail", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="clientAddress">Adresse *</Label>
            <Input
              id="clientAddress"
              value={formData.clientAddress}
              onChange={(e) => onInputChange("clientAddress", e.target.value)}
              required
            />
          </div>
          {showLicense && (
            <div>
              <Label htmlFor="clientLicense">Permis de conduire *</Label>
              <Input
                id="clientLicense"
                value={formData.clientLicense || ""}
                onChange={(e) => onInputChange("clientLicense", e.target.value)}
                required
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
