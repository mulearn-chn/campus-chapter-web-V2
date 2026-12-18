import type { Metadata, Viewport } from "next";
import { ModeProvider } from "@/components/ModeProvider";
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
  themeColor: "#f7f8fb",
};

const modeScript = `
  (function() {
    try {
      var m = localStorage.getItem('mulearn-site-mode');
      if (m === 'play' || m === 'minimal') {
        document.documentElement.setAttribute('data-mode', m);
      } else {
        document.documentElement.setAttribute('data-mode', 'minimal');
      }
    } catch (e) {
      document.documentElement.setAttribute('data-mode', 'minimal');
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
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&family=Onest:wght@400;500;600;700&family=Titan+One&family=Unbounded:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
      </head>
      <body>
        <ModeProvider>
          <PageLoader />
          {children}
        </ModeProvider>
      </body>
    </html>
  );
}
