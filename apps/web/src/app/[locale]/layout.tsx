import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { JsonLd } from "@/components/seo/JsonLd";
import { graph, personJsonLd, websiteJsonLd } from "@/lib/seo";
import { siteConfig } from "@/content/site";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam === "uz" ? "uz" : "en";

  const title =
    locale === "uz"
      ? "Shamshodbek Maxammadjonov — Dasturiy ta’minot muhandisi"
      : "Shamshodbek Maxammadjonov — Software Engineer";

  const description =
    locale === "uz"
      ? "Shamshodbek Maxammadjonovning shaxsiy raqamli identifikatsiyasi: hayot yo‘li, dasturiy ta’minot muhandisligi, loyihalar, maqolalar va tajriba."
      : "Personal digital identity of Shamshodbek Maxammadjonov — life journey, software engineering, projects, writing, and experience.";

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: "%s · Shamshodbek",
    },
    description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    keywords: [
      "Shamshodbek",
      "Shamshodbek Maxammadjonov",
      "Shamshodbek Muhammadjonov",
      "shamshodbekdev",
      "shamshodbek dev",
      "Uzbek developer",
      "O‘zbek dasturchi",
      "Software Engineer Uzbekistan",
      "Python developer",
      "Go developer",
      "Django",
      "FastAPI",
      "Next.js",
      "hosting infrastructure",
      "Telegram Mini Apps",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        uz: "/uz",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "uz" ? "uz_UZ" : "en_US",
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: siteConfig.avatarPath,
          width: 512,
          height: 512,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.avatarPath],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const themeInit = `(function(){try{var t=localStorage.getItem('theme')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam === "uz" ? "uz" : "en";
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${jetbrainsMono.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        <JsonLd data={graph([personJsonLd(locale), websiteJsonLd(locale)])} />
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
