import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", weight: ["400", "700", "800"] });

export const metadata: Metadata = {
  title: "NIZA",
  description:
    "Niza Residencial: casas modernas de 2 y 3 recámaras en avenida y privada en Villa de Pozos, San Luis Potosí.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
