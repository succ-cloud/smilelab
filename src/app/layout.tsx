import type { Metadata } from "next";
import { Great_Vibes, Outfit } from "next/font/google";
import { Providers } from "@/components/site-context";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Smile Lab | Dental Clinic in Cameroon",
  description:
    "The Smile Lab in Douala Bonaberi, opposite Horizon Primary School, Abattoir, designs confident smiles with composite veneers, teeth whitening, fashion braces, teeth gems, medical braces, retainers, and gentle everyday dental care.",
  icons: { icon: "/images/logo-brand.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${script.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
