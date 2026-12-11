import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/header";

export const metadata: Metadata = {
  title: "MINI COOKER - Premium Mini Cooker",
  description: "Sculpted simplicity for your modern kitchen.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
