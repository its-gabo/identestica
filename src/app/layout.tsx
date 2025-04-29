import type { Metadata } from "next";

import { StoryblokProvider } from "@/providers";

import "./globals.css";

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
        <body className="antialiased flex flex-col justify-between gap-12">
          {children}
        </body>
      </html>
    </StoryblokProvider>
  );
}
