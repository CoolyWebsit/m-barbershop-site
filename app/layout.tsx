import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M Barbershop & Men Spa | Kraków",
  description:
    "M Barbershop & Men Spa — salon fryzjerski przy Stefana Rogozińskiego 6 w Krakowie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}