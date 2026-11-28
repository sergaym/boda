import type { Metadata, Viewport } from "next";
import { Caveat, IM_Fell_DW_Pica, Kalam } from "next/font/google";
import { wedding } from "@/config/wedding";
import "./globals.css";

const fell = IM_Fell_DW_Pica({
  variable: "--font-fell",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["300", "400"],
});

export const metadata: Metadata = {
  title: wedding.title,
  description: "Ana Belén y Sergio se casan el 6 de noviembre de 2027 en Murcia.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" data-theme="light" className={`${fell.variable} ${caveat.variable} ${kalam.variable}`}>
      <body>{children}</body>
    </html>
  );
}
