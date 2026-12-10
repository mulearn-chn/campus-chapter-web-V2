import type { Metadata } from "next";
import { Unbounded, Onest } from "next/font/google";
import { PageLoader } from "@/components/PageLoader";
import "./globals.css";

const display = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const sans = Onest({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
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
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
