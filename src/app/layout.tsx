import type { Metadata } from "next";
import "./globals.css";
import AOSInit from "@/components/AOSInit";

export const metadata: Metadata = {
  title: "Happy Outbound Indonesia - Training, Outbound & Event Organizer",
  description: "Penyedia jasa training, outbound, dan event organizer profesional di Indonesia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        <AOSInit />
        {children}
      </body>
    </html>
  );
}
