import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ bookingId: string }> }
) {
  try {
    const { bookingId } = await context.params;
    const bookingIdNum = parseInt(bookingId);
    const { driverId } = await request.json();

    if (!driverId) {
      return NextResponse.json(
        {
          success: false,
          error: "ID du chauffeur requis",
        },
        { status: 400 }
      );
    }

    // Ici, vous feriez normalement un appel à votre API externe

    // Simuler un délai pour l'assignation
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({
      success: true,
      data: {
        bookingId: bookingIdNum,
        driverId,
        assignedAt: new Date().toISOString(),
        message: "Chauffeur assigné avec succès",
      },
    });
  } catch (error) {
    console.error("Erreur lors de l'assignation du chauffeur:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Erreur lors de l'assignation du chauffeur",
      },
      { status: 500 }
    );
  }
}
