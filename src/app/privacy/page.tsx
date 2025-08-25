import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Privacy() {
  return (
    <div id="privacy" className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="mb-4 flex flex-row items-center justify-center gap-4">
            <Link href="/">
              <Image
                src="/assets/logo/logo_subito.png"
                alt="Logo"
                className="w-12 h-12 object-contain"
                width={100}
                height={100}
              />
            </Link>
            <h1 className="mb-2 text-2xl">Politique de confidentialité</h1>
          </div>
          <Badge fontVariant="secondary" className="mb-2">
            Version 1.0 - Mise à jour : 25 août 2025
          </Badge>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            La confidentialité des données personnelles est une priorité pour
            MySubito. Cette politique explique comment nous collectons,
            utilisons, stockons et protégeons vos informations personnelles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Table des matières */}
          <Card className="lg:col-span-1 h-fit sticky top-6">
            <CardHeader>
              <CardTitle>Table des matières</CardTitle>
            </CardHeader>
          </Card>

          {/* Contenu principal */}
          <div className="lg:col-span-3 space-y-8">
            {/* Introduction */}
            <Card>
              <CardContent className="p-8" id="introduction">
                <h2 className="text-2xl font-bold">
                  1. Collecte des informations
                </h2>
              </CardContent>
            </Card>
          </div>
        </div>
        <Separator className="my-8" />
        {/* Pied de page */}
        <div className="text-center text-sm text-muted-foreground">
          <p>© 2025 My Subito. Tous droits réservés.</p>
          <p className="mt-2">Dernière mise à jour : 25 août 2025</p>
        </div>
      </div>
    </div>
  );
}
