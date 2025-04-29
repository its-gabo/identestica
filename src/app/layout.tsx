import type { Metadata } from "next";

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
          className={`antialiased flex flex-col justify-between gap-12 ${quicksand.variable} ${spartan.variable} ${merriweather.variable}`}
        >
          {children}
        </body>
      </html>
    </StoryblokProvider>
  );
}
