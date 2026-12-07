
import "./globals.css";

export const metadata = {
  title: {
    default: "HireLoop | Find Your Next Opportunity",
    template: "%s | HireLoop",
  },
  description:
    "Discover opportunities, connect with employers, and manage your hiring journey with HireLoop.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}