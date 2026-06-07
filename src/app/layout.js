import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Aishwarya Sangam | ScrollHero – Interactive Developer Journey",
  description:
    "Interactive developer portfolio showcasing Aishwarya Sangam's journey as a Computer Science undergraduate. Full stack developer, React enthusiast, and tech community leader.",
  keywords: [
    "developer portfolio",
    "react developer",
    "full stack developer",
    "computer science",
    "aishwarya sangam",
    "scrollhero",
  ],
  openGraph: {
    title: "Aishwarya Sangam | ScrollHero – Interactive Developer Journey",
    description:
      "Interactive developer portfolio showcasing Aishwarya Sangam's journey as a Computer Science undergraduate.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
