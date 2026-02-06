import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/auth-provider";
import Navbar from "@/components/navbar"; // Import the Navbar

export const metadata: Metadata = {
  title: "LTX Video Gen AI",
  description: "Generate high-quality AI videos with LTX-2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased dark bg-black">
        <AuthProvider>
          <Navbar /> {/* Place it here so it appears above the page content */}
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}