import type { Metadata, Viewport } from "next";
import "./globals.css";
import { schoolConfig } from "@/config/schoolInfo";
import { AuthProvider } from "@/context/AuthContext";
import { PortalDataProvider } from "@/context/PortalDataContext";
import { AppLayoutWrapper } from "@/components/layout/AppLayoutWrapper";

export const viewport: Viewport = {
  themeColor: "#0f2d59",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${schoolConfig.name} | Digital Ecosystem`,
    template: `%s | ${schoolConfig.name}`,
  },
  description: schoolConfig.description,
  keywords: [
    "Mary Matha English Medium School",
    "Mary Matha School Ripponpet",
    "Hosanagara Taluk Shimoga School",
    "Light of Knowledge",
    "S.A.B.S. Sisters School",
    "Karnataka State Government Curriculum",
    "English medium school Ripponpet",
    "Pre-KG to Grade 5 admissions 2027-2028",
    "Shivamogga English Medium School",
  ],
  authors: [{ name: schoolConfig.name }],
  creator: schoolConfig.name,
  publisher: schoolConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://marymathaems.edu.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${schoolConfig.name} — Light of Knowledge`,
    description: schoolConfig.description,
    url: "https://marymathaems.edu.in",
    siteName: schoolConfig.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: schoolConfig.name,
    description: schoolConfig.description,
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
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-school-100 selection:text-school-900">
        <AuthProvider>
          <PortalDataProvider>
            <AppLayoutWrapper>{children}</AppLayoutWrapper>
          </PortalDataProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

