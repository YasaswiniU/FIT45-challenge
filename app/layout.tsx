import "./globals.css";
import { ReactNode } from "react";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata = { title: "Fit 45 Challenge", description: "Transform in 45 Days" };

export default function RootLayout({ children }:{ children: ReactNode }){
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}