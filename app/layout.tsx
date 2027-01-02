import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site";
import Navbar from "@/components/Navbar";
import DotMatrix from "@/components/DotMatrix";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Graphics Programming Knights | UCF Computer Graphics Club";
const description =
  "Explore computer graphics at the University of Central Florida. Join GPK for shader workshops, coding challenges and a community of student developers.";

export const metadata: Metadata = {
  metadataBase: siteUrl ?? new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : `http://localhost:${process.env.PORT || 3000}`),
  title,
  description,
  robots: siteUrl ? undefined : { index: false, follow: false },
  openGraph: { title, description, type: "website", siteName: "Graphics Programming Knights" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased isolate`}
      >
        <DotMatrix />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
