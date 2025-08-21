"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, Eye, Key, AlertTriangle, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { ResetPasswordRequest, ResetPasswordResponse } from "@/lib/api";

interface SecuriteTabProps {
  resetPassword: (data: ResetPasswordRequest) => Promise<ResetPasswordResponse>;
}

export default function SecuriteTab({ resetPassword }: SecuriteTabProps) {
  const [loading, setLoading] = useState(false);
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    emailNotifications: true,
    smsNotifications: true,
    sessionTimeout: "7",
    passwordExpiry: "30",
    loginAttempts: "5",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSecurityChange = (setting: string, value: boolean | string) => {
    setSecuritySettings((prev) => ({
      ...prev,
      [setting]: value,
    }));
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation du mot de passe
    if (!passwordData.currentPassword.trim()) {
      toast.error("Veuillez saisir votre ancien mot de passe");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      toast.error("Le mot de passe doit contenir au moins 8 caractères");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }

    if (passwordData.currentPassword === passwordData.newPassword) {
      toast.error("Le nouveau mot de passe doit être différent de l'ancien");
      return;
    }

    try {
      setLoading(true);
      await resetPassword({
        oldPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      // Réinitialiser le formulaire
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setShowOldPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);
    } catch (error) {
      console.error("Erreur lors du changement de mot de passe:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Changement de mot de passe */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Changer le mot de passe
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Mot de passe actuel</Label>
              <div className="relative mt-1">
                <Input
                  id="currentPassword"
                  type={showOldPassword ? "text" : "password"}
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value,
                    })
                  }
                  placeholder="Entrez votre mot de passe actuel"
                  disabled={loading}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowOldPassword(!showOldPassword)}
                  disabled={loading}
                >
                  {showOldPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">Nouveau mot de passe</Label>
              <div className="relative mt-1">
                <Input
                  id="newPassword"
                  type={showNewPassword ? "text" : "password"}
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value,
                    })
                  }
                  placeholder="Entrez votre nouveau mot de passe"
                  disabled={loading}
                />

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  disabled={loading}
                >
                  {showNewPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">
                Confirmer le nouveau mot de passe
              </Label>
              <div className="relative mt-1">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value,
                    })
                  }
                  placeholder="Confirmez votre nouveau mot de passe"
                  disabled={loading}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={loading}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2"
            >
              <Key className="w-4 h-4" />
              {loading ? "Mise à jour..." : "Mettre à jour le mot de passe"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Notifications de sécurité */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Notifications de sécurité
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Notifications par email</p>
                <p className="text-sm text-gray-500">
                  Recevez des alertes par email pour les connexions suspectes
                </p>
              </div>
              <Switch
                disabled={true}
                checked={securitySettings.emailNotifications}
                onCheckedChange={(checked) =>
                  handleSecurityChange("emailNotifications", checked)
                }
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Notifications par SMS</p>
                <p className="text-sm text-gray-500">
                  Recevez des alertes par SMS pour les connexions suspectes
                </p>
              </div>
              <Switch
                disabled={true}
                checked={securitySettings.smsNotifications}
                onCheckedChange={(checked) =>
                  handleSecurityChange("smsNotifications", checked)
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Authentification à deux facteurs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Authentification à deux facteurs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  Activer l&apos;authentification à deux facteurs
                </p>
                <p className="text-sm text-gray-500">
                  Ajoutez une couche de sécurité supplémentaire à votre compte
                </p>
              </div>
              <Switch
                disabled={true}
                checked={securitySettings.twoFactorAuth}
                onCheckedChange={(checked) =>
                  handleSecurityChange("twoFactorAuth", checked)
                }
              />
            </div>

            {securitySettings.twoFactorAuth && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-800"
                  >
                    Activé
                  </Badge>
                  <span className="text-sm text-green-700">
                    L&apos;authentification à deux facteurs est active
                  </span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Paramètres de session */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            Paramètres de session
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sessionTimeout">
                  Délai d&apos;expiration de session (minutes)
                </Label>
                <Input
                  id="sessionTimeout"
                  disabled={true}
                  type="number"
                  value={securitySettings.sessionTimeout}
                  onChange={(e) =>
                    handleSecurityChange("sessionTimeout", e.target.value)
                  }
                  min="5"
                  max="480"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="passwordExpiry">
                  Expiration du mot de passe (jours)
                </Label>
                <Input
                  id="passwordExpiry"
                  disabled={true}
                  type="number"
                  value={securitySettings.passwordExpiry}
                  onChange={(e) =>
                    handleSecurityChange("passwordExpiry", e.target.value)
                  }
                  min="30"
                  max="365"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="loginAttempts">
                  Tentatives de connexion max
                </Label>
                <Input
                  id="loginAttempts"
                  type="number"
                  value={securitySettings.loginAttempts}
                  onChange={(e) =>
                    handleSecurityChange("loginAttempts", e.target.value)
                  }
                  disabled={true}
                  min="3"
                  max="10"
                />
              </div>
            </div>

            <Button disabled={true} className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              {loading ? "Sauvegarde..." : "Sauvegarder les paramètres"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
