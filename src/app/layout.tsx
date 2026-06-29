import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://climbuniqueltd.com"), // TODO: replace with your real domain once live
  title: "Climb Unique Global Limited | Logistics & Freight Forwarding Nigeria",
  description:
    "Nigeria's trusted customs clearing, freight forwarding, and haulage company. Port-to-door logistics solutions for multinationals and leading companies. RC No: 7373467.",
  keywords: [
    "customs clearing Nigeria",
    "freight forwarding Lagos",
    "haulage Apapa",
    "logistics Nigeria",
    "cargo clearing",
    "container transport",
  ],
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Climb Unique Global Limited",
    description: "End-to-end logistics, customs clearing & haulage — Lagos, Nigeria",
    type: "website",
    url: "https://climbuniqueltd.com",
    siteName: "Climb Unique Global Limited",
    images: [
      {
        url: "/logo.png",
        width: 861,
        height: 477,
        alt: "Climb Unique Global Limited logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Climb Unique Global Limited",
    description: "End-to-end logistics, customs clearing & haulage — Lagos, Nigeria",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Climb Unique Global Limited",
    url: "https://climbuniqueltd.com",
    logo: "https://climbuniqueltd.com/logo.png",
    description:
      "Nigeria's trusted customs clearing, freight forwarding, and haulage company based in Apapa, Lagos.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 17 Commercial Road",
      addressLocality: "Apapa, Lagos",
      addressCountry: "NG",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+234-803-230-9481",
      contactType: "customer service",
      email: "climbuniqueltd@gmail.com",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${syne.variable} ${dmSans.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
