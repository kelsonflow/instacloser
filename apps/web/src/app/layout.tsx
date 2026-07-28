import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InstaCloser",
  description: "AI-assisted social inbox and lead capture for small businesses"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
