import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Barriguita y Corazón Contento",
  description:
    "Alimentación personalizada para perros con ingredientes naturales y orientación veterinaria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}