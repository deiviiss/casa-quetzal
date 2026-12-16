import { GoogleAnalytics } from "@next/third-parties/google"
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Provider";
import { Toaster } from "sonner";
import { SidebarCart } from "@/components/landing/SidebarCart";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Casa Quetzal Cannabis Seeds - Innovación en Genética y Sustentabilidad del Cáñamo",
  description:
    "Descubre semillas certificadas, productos derivados y un dispensario digital exclusivo. Únete a la revolución del cáñamo con Casa Quetzal Cannabis Seeds.",
  other: {
    "business-profile-verification": "EzFijepcE0o-3Vm622xpV5GtGUCpO0jsfqxa2pkSrEQ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${oswald.variable} antialiased`}
      >
        <Providers>
          <SidebarCart />
          {children}
          <Toaster
            position="top-right"
            expand={false}
            richColors
            toastOptions={{
              style: {
                borderRadius: '1rem',
              },
              className: 'font-sans',
            }}
          />
        </Providers>

        {process.env.NODE_ENV === 'production' && process.env.VERCEL && (
          <>
            <SpeedInsights />
            <Analytics />
          </>
        )}
        <GoogleAnalytics gaId="G-M5E9J1WMNP" />
      </body>
    </html>
  );
}
