import type { Metadata } from "next";

import { Navigation } from "@/components";
import { StoryblokProvider } from "@/providers";

import "./globals.css";
import { merriweather, quicksand, spartan } from "@/fonts";

export const metadata: Metadata = {
  title: "Identestica",
  description: "Identestica landing page",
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
          className={`antialiased relative flex flex-col items-center justify-between gap-6 md:gap-9 lg:gap-12 ${quicksand.variable} ${spartan.variable} ${merriweather.variable}`}
        >
          <Navigation />
          {children}
        </body>
      </html>
    </StoryblokProvider>
  );
}
