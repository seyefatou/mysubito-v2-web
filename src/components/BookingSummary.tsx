"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/formatPrice";

interface BookingSummaryProps {
  title?: string;
  items: Array<{
    label: string;
    value: string | number;
    isPrice?: boolean;
  }>;
}

export function BookingSummary({
  title = "Résumé",
  items,
}: BookingSummaryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex justify-between">
            <span className="text-gray-600">{item.label}:</span>
            <span
              className={`font-medium ${item.isPrice ? "text-green-600" : ""}`}
            >
              {item.isPrice ? formatPrice(Number(item.value)) : item.value}
            </span>
          </div>
        ))}
        <Separator />
        <div className="flex justify-between text-lg font-bold">
          <span>Prix total:</span>
          <span className="text-green-600">
            {formatPrice(
              items
                .filter((item) => item.isPrice)
                .reduce((sum, item) => sum + Number(item.value), 0)
            )}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
