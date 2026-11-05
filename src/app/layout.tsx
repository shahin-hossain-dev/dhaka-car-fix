import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/components/providers";
import { SITE } from "@/lib/constants/site";
import { serverApi } from "@/lib/api/server";
import { renderCustomCode } from "@/lib/render-custom-code";

// The landing redesign is Poppins-only (no separate display face) — both
// `font-display` and `font-sans` tokens in globals.css point at this var.
// Poppins is not a variable font, so each weight in use is listed explicitly.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Car Battery Replacement Dhaka | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [SITE.ogImage],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await serverApi.settings.get();

  return (
    <html lang="en-US" className={`${poppins.variable} h-full antialiased`}>
      <head>{renderCustomCode(settings.headCode, "head")}</head>
      <body className="bg-paper text-ink flex min-h-full flex-col">
        {renderCustomCode(settings.bodyCode, "body")}
        <Providers>{children}</Providers>
        {renderCustomCode(settings.footerCode, "footer")}
      </body>
    </html>
  );
}
