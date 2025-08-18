import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// Schéma de validation pour la requête
const loginSchema = z.object({
  email: z.string().email("Adresse email invalide"),
  password: z
    .string()
    .min(6, "Le mot de passe doit contenir au moins 6 caractères"),
});

export async function POST(request: NextRequest) {
  try {
    // Récupérer les données de la requête
    const body = await request.json();

    // Valider les données
    const validatedData = loginSchema.parse(body);

    // Simuler une vérification d'authentification
    // Dans un vrai projet, vous vérifieriez contre votre base de données
    if (
      validatedData.email === "admin@mysubito.com" &&
      validatedData.password === "password123"
    ) {
      // Authentification réussie
      return NextResponse.json({
        success: true,
        message: "Connexion réussie",
        user: {
          id: "1",
          email: validatedData.email,
          name: "Admin MySubito",
          role: "admin",
        },
        token: "fake-jwt-token-" + Date.now(), // Dans un vrai projet, générez un vrai JWT
      });
    } else {
      // Authentification échouée
      return NextResponse.json(
        {
          success: false,
          message: "Email ou mot de passe incorrect",
        },
        { status: 401 }
      );
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Erreur de validation
      return NextResponse.json(
        {
          success: false,
          message: "Données invalides",
          errors: error.message,
        },
        { status: 400 }
      );
    }

    // Erreur serveur
    console.error("Erreur lors de la connexion:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Erreur interne du serveur",
      },
      { status: 500 }
    );
  }
}
