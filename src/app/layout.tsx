import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { LayoutContent } from "@/components/layout/layout-content";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MedJobs - Find Your Dream Medical Career",
    template: "%s | MedJobs",
  },
  description:
    "India's premier healthcare job marketplace. Connect with top hospitals, find verified job opportunities, and advance your medical career.",
  keywords: [
    "medical jobs",
    "healthcare careers",
    "doctor jobs",
    "nurse jobs",
    "hospital jobs",
    "healthcare recruitment",
    "medical professionals",
    "India healthcare jobs",
  ],
  authors: [{ name: "MedJobs" }],
  creator: "MedJobs",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://medjobs.in",
    siteName: "MedJobs",
    title: "MedJobs - Find Your Dream Medical Career",
    description:
      "India's premier healthcare job marketplace. Connect with top hospitals and advance your medical career.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MedJobs - Healthcare Job Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MedJobs - Find Your Dream Medical Career",
    description:
      "India's premier healthcare job marketplace. Connect with top hospitals and advance your medical career.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <AuthProvider>
            <LayoutContent>{children}</LayoutContent>
        </AuthProvider>
      </body>
    </html>
  );
}

