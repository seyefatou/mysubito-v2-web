import { Loader2 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold">En cours de développement</h1>
      <Loader2 className="w-4 h-4 animate-spin" />
    </div>
  );
}
