import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moments Précieux | Cadeaux raffinés au Maroc",
  description:
    "Une boutique marocaine de cadeaux élégants pour mariages, anniversaires, naissances, Saint-Valentin et moments précieux.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
