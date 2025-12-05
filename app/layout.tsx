import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PDF Storage",
  description: "Upload, search, and view your PDFs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
