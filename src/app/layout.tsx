import type { Metadata, Viewport } from "next";
import { ChatbotTrigger } from "@/components/ChatbotTrigger";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://mulearn-chn-v2.vercel.app"
  ),
  title: "µLearn CHN | College of Engineering Chengannur",
  description:
    "Official website of the µLearn CHN campus chapter at College of Engineering Chengannur. Join a peer-learning community for skills, projects, events, and growth.",
  icons: {
    icon: "https://mulearn.org/favicon.ico",
  },
  openGraph: {
    title: "µLearn CHN | College of Engineering Chengannur",
    description:
      "A student-led peer learning community powered by GTech µLearn. Discover events, learning circles, and the team at CHN.",
    type: "website",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#1B5FD0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Keep absolutely positioned media inside their frames even if the CSS bundle fails. */}
        <style>{":where(.relative) { position: relative; }"}</style>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preload" href="/fonts/titanone.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/bigshouldersdisplay.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <ChatbotTrigger />
      </body>
    </html>
  );
}
