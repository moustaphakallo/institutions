import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DTK Corporation SARL",
  description: "Entreprise multisectorielle de services en Guinée",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
