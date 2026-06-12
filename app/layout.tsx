import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SLAMMY",
  description: "Tic-Tac-Toe with attitude",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
