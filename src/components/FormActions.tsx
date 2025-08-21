"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Save, X, Loader2 } from "lucide-react";

interface FormActionsProps {
  onSubmit: () => void;
  onCancel: () => void;
  submitting: boolean;
  submitText?: string;
  cancelText?: string;
}

export function FormActions({
  onSubmit,
  onCancel,
  submitting,
  submitText = "Enregistrer",
  cancelText = "Annuler",
}: FormActionsProps) {
  return (
    <div className="space-y-3">
      <Button
        type="submit"
        className="w-full"
        disabled={submitting}
        onClick={onSubmit}
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Enregistrement...
          </>
        ) : (
          <>
            <Save className="w-4 h-4 mr-2" />
            {submitText}
          </>
        )}
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        className="w-full"
      >
        <X className="w-4 h-4 mr-2" />
        {cancelText}
      </Button>
    </div>
  );
}
