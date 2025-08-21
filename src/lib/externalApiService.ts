// Service pour les appels à l'API externe

interface ApiResponse<T = unknown> {
  success: boolean;
  status: number;
  message?: string;
  data?: T;
  error?: string;
}

export async function fetchFromExternalAPI<T = unknown>(
  endpoint: string,
  options: {
    method?: string;
    headers?: Record<string, string>;
    body?: unknown;
  } = {}
): Promise<ApiResponse<T>> {
  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/v1";

  const { method = "GET", headers = {}, body } = options;

  try {
    if (body) {
    }

    const requestOptions: RequestInit = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
    };

    if (body && method !== "GET") {
      requestOptions.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, requestOptions);

    // Essayer de parser la réponse JSON
    let responseData: unknown = null;
    try {
      responseData = await response.json();
    } catch (parseError) {
      console.warn(`[API] Impossible de parser la réponse JSON:`, parseError);
    }

    if (!response.ok) {
      // Si on a une réponse JSON avec un message d'erreur
      if (
        responseData &&
        typeof responseData === "object" &&
        responseData !== null &&
        "message" in responseData
      ) {
        throw new Error(String((responseData as { message: unknown }).message));
      }
      // Sinon, utiliser le statut HTTP
      throw new Error(`Erreur API: ${response.status} ${response.statusText}`);
    }

    return {
      success: true,
      status: response.status,
      message:
        responseData &&
        typeof responseData === "object" &&
        responseData !== null &&
        "message" in responseData
          ? String((responseData as { message: unknown }).message)
          : undefined,
      data: responseData as T,
    };
  } catch (error) {
    console.error(`[API] Erreur lors de l'appel à ${endpoint}:`, error);

    return {
      success: false,
      status: 500,
      error: error instanceof Error ? error.message : "Erreur inconnue",
      message: error instanceof Error ? error.message : "Erreur inconnue",
    };
  }
}
