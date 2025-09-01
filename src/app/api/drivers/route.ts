import { NextRequest, NextResponse } from "next/server";
import { Driver } from "@/lib/driverService";

// Données fictives des chauffeurs pour la démonstration
const mockDrivers: Driver[] = [
  {
    id: 1,
    prenom: "Mamadou",
    nom: "Diallo",
    email: "mamadou.diallo@example.com",
    telephone: "+221 77 123 4567",
    adresse: "Dakar Centre",
    statut: "ACTIVE",
    role: "DRIVER_COMPAGNY",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    prenom: "Ousmane",
    nom: "Ndiaye",
    email: "ousmane.ndiaye@example.com",
    telephone: "+221 76 234 5678",
    adresse: "Almadies",
    statut: "ACTIVE",
    role: "DRIVER_COMPAGNY",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 3,
    prenom: "Fatou",
    nom: "Sall",
    email: "fatou.sall@example.com",
    telephone: "+221 78 345 6789",
    adresse: "Yoff",
    statut: "ACTIVE",
    role: "DRIVER_COMPAGNY",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 4,
    prenom: "Ibrahima",
    nom: "Ba",
    email: "ibrahima.ba@example.com",
    telephone: "+221 77 456 7890",
    adresse: "Mermoz",
    statut: "DEACTIVATED",
    role: "DRIVER_COMPAGNY",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 5,
    prenom: "Aissatou",
    nom: "Diop",
    email: "aissatou.diop@example.com",
    telephone: "+221 76 567 8901",
    adresse: "Ouakam",
    statut: "ACTIVE",
    role: "DRIVER_COMPAGNY",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 6,
    prenom: "Modou",
    nom: "Fall",
    email: "modou.fall@example.com",
    telephone: "+221 78 678 9012",
    adresse: "Pikine",
    statut: "ACTIVE",
    role: "DRIVER_COMPAGNY",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 7,
    prenom: "Mariama",
    nom: "Sow",
    email: "mariama.sow@example.com",
    telephone: "+221 77 789 0123",
    adresse: "Guediawaye",
    statut: "ACTIVE",
    role: "DRIVER_COMPAGNY",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 8,
    prenom: "Cheikh",
    nom: "Wade",
    email: "cheikh.wade@example.com",
    telephone: "+221 76 890 1234",
    adresse: "Medina",
    statut: "ACTIVE",
    role: "DRIVER_COMPAGNY",
    createdAt: "2024-01-01T00:00:00Z",
  },
];

export async function GET(request: NextRequest) {
  try {
    console.log("🚗 API /api/drivers appelée");
    const { searchParams } = new URL(request.url);

    // Paramètres de filtrage
    const isAvailable = searchParams.get("isAvailable");
    const vehicleType = searchParams.get("vehicleType");
    const location = searchParams.get("location");

    console.log("📋 Paramètres reçus:", { isAvailable, vehicleType, location });

    // Filtrer les chauffeurs selon les critères
    let filteredDrivers = mockDrivers;

    if (isAvailable !== null) {
      const available = isAvailable === "true";
      filteredDrivers = filteredDrivers.filter(
        (driver) => (driver.statut === "ACTIVE") === available
      );
    }

    if (location) {
      filteredDrivers = filteredDrivers.filter((driver) =>
        driver.adresse.toLowerCase().includes(location.toLowerCase())
      );
    }

    console.log("✅ Chauffeurs filtrés:", filteredDrivers.length);

    return NextResponse.json({
      success: true,
      data: {
        drivers: filteredDrivers,
        total: filteredDrivers.length,
      },
    });
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des chauffeurs:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Erreur lors de la récupération des chauffeurs",
      },
      { status: 500 }
    );
  }
}
