"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  const isMaintenance = process.env.NEXT_PUBLIC_ENV;
  if (isMaintenance === "development") {
    router.push("/maintenance");
  }

  return (
    <div>
      <h1>Home</h1>
    </div>
  );
}
