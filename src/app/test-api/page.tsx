"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchAirportShuttleDetail } from "@/lib/airportShuttleService";

export default function TestApiPage() {
  const [bookingId, setBookingId] = useState("4");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const testApi = async () => {
    if (!bookingId) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetchAirportShuttleDetail(bookingId);
      console.log("API Response:", response);
      setResult(response);
    } catch (err) {
      console.error("Error:", err);
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Test de l'API</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Test de fetchAirportShuttleDetail</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="bookingId">ID de la réservation</Label>
            <Input
              id="bookingId"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder="Entrez l'ID de la réservation"
            />
          </div>

          <Button onClick={testApi} disabled={loading}>
            {loading ? "Test en cours..." : "Tester l'API"}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Card className="mb-6 border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-800">Erreur</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-700">{error}</p>
          </CardContent>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Résultat de l'API</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label>Success:</Label>
                <p className="font-mono">
                  {result.success ? "✅ Oui" : "❌ Non"}
                </p>
              </div>

              {result.message && (
                <div>
                  <Label>Message:</Label>
                  <p className="font-mono">{result.message}</p>
                </div>
              )}

              {result.data && (
                <div>
                  <Label>Données:</Label>
                  <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
