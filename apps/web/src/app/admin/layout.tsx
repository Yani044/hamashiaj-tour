import type { Metadata } from "next";
import "../globals.css";
import { geistMono, geistSans, playfairDisplay } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Panel administrador | Hamashiaj Tour",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
