import type { Metadata, Viewport } from "next";
import { Jost, Playfair_Display } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { campaign } from "@/config/campaign";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

function resolveSiteUrl() {
  const fromConfig = campaign.siteUrl.trim();
  if (fromConfig) return fromConfig;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteUrl()),
  title: campaign.seo.title,
  description: campaign.seo.description,
  applicationName: "Prime Esthetics Salvador",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    locale: "pt_BR",
    siteName: "Prime Esthetics Salvador",
    title: campaign.seo.title,
    description: campaign.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: campaign.seo.title,
    description: campaign.seo.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#b9553d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${jost.variable} antialiased`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
