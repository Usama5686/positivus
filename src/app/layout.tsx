import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Positivus – Digital Marketing Agency",
  description:
    "We help businesses grow and succeed online through SEO, PPC, and content strategy.",
  openGraph: {
    title: "Positivus – Digital Marketing Agency",
    description:
      "Explore how we help businesses grow through powerful digital marketing solutions.",
    url: "https://positivus-chi-one.vercel.app",
    siteName: "Positivus",
  },
  twitter: {
    card: "summary_large_image",
    title: "Positivus – Grow Your Business Online",
    description: "Expert SEO, PPC, and social media marketing services.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-space-grotesk" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
