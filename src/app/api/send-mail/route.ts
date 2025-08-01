import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "re_123");

export async function POST(req: Request) {
  try {
    const { to, subject, html } = await req.json();
    if (!to || !subject || !html) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
    }
    const data = await resend.emails.send({
      from: process.env.RESEND_FROM || "noreply@mysubito.net",
      to,
      subject,
      html,
    });
    return NextResponse.json({ success: true, data });
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : "Erreur d'envoi";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
