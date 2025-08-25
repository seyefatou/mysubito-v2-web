import { z } from "zod";

export const loginAdminFormSchema = z.object({
  email: z.string().email("Adresse email invalide"),
  password: z.string().nonempty({
    message: "Mot de passe requis",
  }),
});

export const forgotPasswordFormSchema = z.object({
  email: z.string().email({
    message: "Email invalide",
  }),
});
