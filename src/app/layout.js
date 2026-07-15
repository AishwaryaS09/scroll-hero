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
  title: "Aishwarya Sangam | Full-Stack Developer",
  description:
    "Portfolio of Aishwarya Sangam, a Full-Stack Developer building scalable, responsive web applications with React, Next.js, Node.js, databases, and modern development tools.",
  keywords: [
    "aishwarya sangam", "full stack developer", "react developer",
    "next.js developer", "software engineer", "portfolio",
    "computer science", "web developer",
  ],
  openGraph: {
    title: "Aishwarya Sangam | Full-Stack Developer",
    description:
      "Portfolio of Aishwarya Sangam, a Full-Stack Developer building scalable, responsive web applications with React, Next.js, Node.js, databases, and modern development tools.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
