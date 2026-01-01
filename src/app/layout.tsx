import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"]
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"]
});

export const metadata: Metadata = {
  title: "Andrew Zhang - Portfolio",
  description:
    "Founding Engineer @ Hemut (YC X25) | UCLA Alumni | Full-Stack Developer | Software Engineer",
  keywords: [
    "Andrew Zhang",
    "Portfolio",
    "Software Engineer",
    "UCLA",
    "Computer Science",
    "Full-Stack Developer"
  ],
  authors: [{ name: "Andrew Zhang" }],
  openGraph: {
    title: "Andrew Zhang - Portfolio",
    description:
      "Founding Engineer @ Hemut (YC X25) | UCLA Alumni | Full-Stack Developer | Software Engineer",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} antialiased font-sans bg-background text-foreground`}
        style={{ fontFamily: "var(--font-outfit), system-ui, sans-serif" }}
      >
        <div className="relative min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
