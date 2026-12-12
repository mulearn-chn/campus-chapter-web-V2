import type { Metadata, Viewport } from "next";
import { PageLoader } from "@/components/PageLoader";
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

const themeScript = `
  (function() {
    try {
      var t = localStorage.getItem('theme');
      if (t === 'dark' || t === 'light') {
        document.documentElement.setAttribute('data-theme', t);
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&family=Titan+One&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
