import type { Metadata } from "next";

import { Navigation, CookieConsent } from "@/components";
import { StoryblokProvider } from "@/providers";

import "./globals.css";
import { merriweather, quicksand, spartan } from "@/fonts";

export const metadata: Metadata = {
  title: "Identestica | Twój partner w protetyce",
  description:
    "Specjalistyczna pracownia protetyczna oferująca najwyższej jakości usługi dentystyczne i protetyczne. Twój zaufany partner w drodze do pięknego uśmiechu.",
  keywords: [
    "protetyka",
    "dentystyka",
    "pracownia protetyczna",
    "usługi dentystyczne",
    "protezy",
  ],
  authors: [{ name: "Identestica" }],
  creator: "Identestica",
  publisher: "Identestica",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://identestica.pl",
    title: "Identestica | Twój partner w protetyce",
    description:
      "Specjalistyczna pracownia protetyczna oferująca najwyższej jakości usługi dentystyczne i protetyczne.",
    siteName: "Identestica",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <StoryblokProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`antialiased  ${quicksand.variable} ${spartan.variable} ${merriweather.variable} overflow-x-hidden`}
        >
          <Navigation />
          <main className="relative flex flex-col items-center justify-between gap-6 md:gap-9 lg:gap-12">
            {children}
          </main>
          <CookieConsent />
        </body>
      </html>
    </StoryblokProvider>
  );
}
