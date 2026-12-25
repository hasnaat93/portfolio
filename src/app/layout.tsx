import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { stageModeScript } from "@/components/stage/stage-mode-script";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const mona = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona",
  display: "swap",
});

const title = `${profile.name} – Software Engineer, AI Engineering & Data Science`;
const description =
  "Software engineer in Lahore, Pakistan, working in AI engineering and data science: Claude Code agents, Python, SQL and data pipelines.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s – ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: { type: "profile", firstName: "Hasnat", lastName: "Ahmed", url: "/", siteName: profile.name, title, description, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#08090d", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The inline script below sets data-stage before hydration, which React would otherwise report as a mismatch.
    <html lang="en" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: stageModeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
