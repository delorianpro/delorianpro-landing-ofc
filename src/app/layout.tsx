import type { Metadata } from "next";
import "./globals.css";
import { title_font, subtitle_font } from "@/functions/fonts";
import Script from "next/script";
import { ModalProvider } from "@/components/context/ModalContext";
import { ModalGlobal } from "@/components/modalGlobal/ModalGlobal";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="pt-BR">
      <head>
         <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-KHJB6BBN0S"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-KHJB6BBN0S');
          `}
        </Script>
      </head>
      <body className={`${title_font.variable} ${subtitle_font.variable}`}>
        <ModalProvider >
          {children}
          <ModalGlobal />
        </ModalProvider>
      </body>
    </html>
  );
}
