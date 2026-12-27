import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noema: Your own Wikipedia, compiled from your files",
  description:
    "Connect Notion, Google Drive, Gmail, GitHub and desktop files. Noema builds a private wiki you can explore in 3D and ask anything, with every answer cited to the source.",
  metadataBase: new URL("https://noema-app-main.vercel.app"),
  openGraph: {
    title: "Noema: Your own Wikipedia, compiled from your files",
    description:
      "A personal knowledge OS that connects your files, builds a private wiki, maps them as a 3D galaxy, and answers with citations.",
    url: "https://noema-app-main.vercel.app",
    siteName: "Noema",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noema: Your own Wikipedia, compiled from your files",
    description:
      "Connect Notion, Drive, Gmail, GitHub and your desktop. Explore your knowledge in 3D and get cited answers.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full dark`}
    >
      <body className="min-h-full bg-bg text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
