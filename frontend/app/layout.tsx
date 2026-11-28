// app/layout.tsx
import type { Metadata, Viewport } from "next";
import ThemeProvider from "./components/ThemeProvider";
import LocaleProvider from "./components/LocaleProvider";
import PwaRegister from "./components/PwaRegister";
import CookieNotice from "./components/CookieNotice";
import { SITE } from "../src/data/site";
import { dirOf } from "../src/i18n/config";
import { getT } from "../src/i18n/server";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/900.css";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getT();
  return {
    metadataBase: new URL(SITE.url),
    title: { default: t.meta.title, template: `%s` },
    description: t.meta.description,
    applicationName: t.brand.name,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website", siteName: t.brand.name, title: t.meta.title, description: t.meta.description,
      locale: locale === "fa" ? "fa_IR" : "en_US", images: [{ url: "/icons/icon-512.png", width: 512, height: 512, alt: t.meta.ogAlt }],
    },
    twitter: { card: "summary", title: t.meta.title, description: t.meta.description },
    icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
    appleWebApp: { capable: true, title: t.brand.name, statusBarStyle: "black-translucent" },
  };
}

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { t, locale } = await getT();
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Organization", name: t.brand.name, url: SITE.url,
      logo: `${SITE.url}/icons/icon-512.png`, email: SITE.email, telephone: "+989177892994",
      address: { "@type": "PostalAddress", streetAddress: SITE.address[locale], addressLocality: locale === "fa" ? "شیراز" : "Shiraz", addressCountry: "IR" },
      sameAs: [SITE.social.telegram, SITE.social.whatsapp],
    },
    {
      "@context": "https://schema.org", "@type": "WebSite", name: t.brand.name, url: SITE.url, inLanguage: locale,
      potentialAction: { "@type": "SearchAction", target: `${SITE.url}/products?q={search_term_string}`, "query-input": "required name=search_term_string" },
    },
  ];
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <ThemeProvider>
          <LocaleProvider initial={locale}>
            {children}
            <CookieNotice />
          </LocaleProvider>
          <PwaRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
