import type { Metadata } from "next";
import { Outfit, Montserrat } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Akbarov Javohir | Dasturchi Portfoliose",
  description: "Akbarov Javohir - 11 yoshli dasturchi va kelajakdagi prezident maktabi o'quvchisining shaxsiy portfoliose. Sayt yaratish va mobil o'yinlar.",
  keywords: ["Akbarov Javohir", "Javohirbek", "Portfolio", "Dasturchi", "11 yoshli dasturchi", "Farg'ona", "Uzbekistan Developer"],
  authors: [{ name: "Akbarov Javohir" }],
  openGraph: {
    title: "Akbarov Javohir | Shaxsiy Portfolio",
    description: "11 yoshli dasturchi va kelajakdagi prezident maktabi o'quvchisining shaxsiy portfoliose.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${outfit.variable} ${montserrat.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-black text-white font-sans overflow-x-hidden selection:bg-orange-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
