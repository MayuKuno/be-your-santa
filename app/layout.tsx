import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BeYourSanta",
  description: "Anonymous gift exchange app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
