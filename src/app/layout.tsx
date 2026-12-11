import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: {
    default: "HireLoop | Find Your Next Opportunity",
    template: "%s | HireLoop",
  },
  description:
    "Discover opportunities, connect with employers, and manage your hiring journey with HireLoop.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}