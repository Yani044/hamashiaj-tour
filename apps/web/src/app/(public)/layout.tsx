import type { Metadata } from "next";
import "../globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { geistMono, geistSans, playfairDisplay } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Hamashiaj Tour",
  description: "Encontrá alojamientos, excursiones, viajes grupales y paquetes turísticos.",
  openGraph: {
    title: "Hamashiaj Tour",
    description: "Encontrá alojamientos, excursiones, viajes grupales y paquetes turísticos.",
    images: ["/logo.png"],
  },
};

export default function PublicRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} font-sans antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
