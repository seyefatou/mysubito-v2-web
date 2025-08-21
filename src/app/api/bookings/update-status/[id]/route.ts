import { NextRequest, NextResponse } from "next/server";
import { fetchFromExternalAPI } from "@/lib/externalApiService";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { status } = await request.json();

    // Validation du statut
    const validStatuses = [
      "pending",
      "confirmed",
      "rejected",
      "deleted",
      "cancelled",
      "completed",
    ];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Statut invalide",
        },
        { status: 400 }
      );
    }

    // Validation de l'ID
    if (!id || isNaN(Number(id))) {
      return NextResponse.json(
        {
          success: false,
          message: "ID de réservation invalide",
        },
        { status: 400 }
      );
    }

    // Appel à l'API externe avec fetchFromExternalAPI
    const apiResponse = await fetchFromExternalAPI(
      `/bookings/update-status/${id}`,
      {
        method: "PUT",
        body: { statut: status },
      }
    );

    if (!apiResponse.success) {
      throw new Error(
        apiResponse.error ||
          apiResponse.message ||
          "Erreur lors de la mise à jour du statut"
      );
    }

    // Retourner la réponse de succès
    return NextResponse.json({
      success: true,
      status: apiResponse.status,
      message: apiResponse.message || "Statut mis à jour avec succès",
      data: apiResponse.data || {
        id: Number(id),
        status,
        updatedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Erreur lors de la mise à jour du statut:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Erreur interne du serveur",
      },
      { status: 500 }
    );
  }
}
