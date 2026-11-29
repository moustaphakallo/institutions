import { NextResponse } from "next/server";
export default function ContactPage() {
  return <main>Contact test</main>;
}
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, phone, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Veuillez remplir les champs obligatoires." },
        { status: 400 },
      );
    }

    console.log("Nouveau message :", {
      name,
      email,
      phone,
      subject,
      message,
      createdAt: new Date(),
      status: "new",
    });

    return NextResponse.json(
      { message: "Votre demande a été envoyée." },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de l'envoi." },
      { status: 500 },
    );
  }
  
}
