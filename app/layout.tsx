import type { Metadata } from "next";
import { Literata, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const literata = Literata({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-literata",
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
      className={`dark ${literata.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="bg-noise min-h-screen bg-background text-on-background antialiased">
        <a
          href="#main"
          className="sr-only font-mono-label text-mono-label focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-primary focus:bg-background focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
