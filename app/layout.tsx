import type { Metadata } from "next";
import { Inter, Shantell_Sans, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import { MotionProvider, ScrollProgress } from "@/components/motion";
import SmoothScroll from "@/components/SmoothScroll";
import { DESCRIPTION, NAME, SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  // Fallback after the system font stack; not needed for first paint.
  preload: false,
});

const shantell = Shantell_Sans({
  variable: "--font-shantell",
  subsets: ["latin"],
  weight: ["300", "400"],
  preload: false,
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${NAME} | Frontend Engineer`,
    template: `%s | ${NAME}`,
  },
  description: DESCRIPTION,
  applicationName: NAME,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  keywords: [
    NAME,
    "Moch. Sugih Nugraha",
    "Sugih Nugraha",
    "Frontend Engineer",
    "Next.js developer Indonesia",
    "React developer Sumedang",
  ],
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: NAME,
    title: `${NAME} | Frontend Engineer`,
    description: DESCRIPTION,
    firstName: "Moch Sugih",
    lastName: "Nugraha",
    images: [{ url: "/profile-sugih.jpg", alt: NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${NAME} | Frontend Engineer`,
    description: DESCRIPTION,
    images: ["/profile-sugih.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      {
        url: "/favicon.png?v=5",
        href: "/favicon.png?v=5",
      },
    ],
  },
  verification: {
    google: "RJW3mxA5Onz8896dm4HhwMRimpMwRkTQVevNdkmpHiY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${shantell.variable} ${bebas.variable} font-sans bg-[#f5f5f4] text-zinc-900 antialiased`}
      >
        <SmoothScroll>
          <MotionProvider>
            <ScrollProgress />
            {children}
            <Footer />
          </MotionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
