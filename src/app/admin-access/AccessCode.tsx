import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AccessCode() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    console.log("Code soumis :", code);

    // Code d'accès admin fictif : 'ADMIN123'
    if (code === "141224") {
      // Pose le cookie admin_code côté client
      document.cookie = "admin_code=ok; path=/; max-age=600";
      router.push("/admin/login");
    } else {
      toast.error("Code incorrect");
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col items-center">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <InputOTP
          maxLength={6}
          className="mx-auto"
          autoFocus
          value={code}
          onChange={(e) => setCode(e)}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Validation..." : "Valider"}
        </Button>
      </form>
    </div>
  );
}
