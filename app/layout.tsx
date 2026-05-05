import type { Metadata } from "next";

import "intl-tel-input/styles";
import "./[locale]/globals.css";
import { LocaleHtmlAttributes } from "@/components/locale-html-attributes";

export const metadata: Metadata = {
  title: "Hamza Oliver Factory",
  description: "Everything you need",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className="antialiased">
        <LocaleHtmlAttributes />
        {children}
      </body>
    </html>
  );
}
