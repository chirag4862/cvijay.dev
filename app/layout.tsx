import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Aurora } from "@/components/Aurora";
import { BackgroundField } from "@/components/BackgroundField";

const instrument = Instrument_Serif({
  weight: "400",
  style: ["italic", "normal"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const caveat = Caveat({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cvijay.dev"),
  title: {
    default: "Chirag Vijay — AI/ML Engineer",
    template: "%s · Chirag Vijay",
  },
  description:
    "Chirag Vijay builds RAG systems and document-AI pipelines — retrieval, evaluation, and production-shaped LLM work. Selected projects: Lexora and DocLayout-YOLO.",
  openGraph: {
    title: "Chirag Vijay — AI/ML Engineer",
    description:
      "Builds RAG systems and document-AI pipelines. Real architecture, real eval numbers.",
    url: "https://cvijay.dev",
    siteName: "cvijay.dev",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${inter.variable} ${jetbrains.variable} ${caveat.variable}`}
    >
      <body className="grain min-h-screen antialiased">
        <Aurora />
        <BackgroundField />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:text-xs"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="relative z-[2]">
          {children}
        </main>
      </body>
    </html>
  );
}
