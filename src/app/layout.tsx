import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kalsoom Lakhani",
  description:
    "Kalsoom Lakhani — Co-Founder & General Partner of i2i Ventures, Founder of Invest2Innovate, writer, and emerging-market venture investor between Washington, D.C. and Pakistan.",
  openGraph: {
    title: "Kalsoom Lakhani",
    description:
      "Venture investor, ecosystem builder, and writer. Co-Founder & General Partner at i2i Ventures and Founder of Invest2Innovate.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable}`}>
      <body className="bg-[#fcfcfa] font-sans text-[#141413] antialiased selection:bg-[#16261e] selection:text-white">
        {children}
      </body>
    </html>
  );
}
