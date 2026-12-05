import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionPreferencesProvider } from "@/components/MotionPreferencesContext";
import { PostHogProvider } from "@/components/PostHogProvider";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Akash S | Frontend Developer — React, Next.js, React Native & TypeScript",
  description:
    "Portfolio of Akash S, Frontend Developer with 3.5+ years of experience building scalable web and mobile applications across FinTech, ESG, and Insurance using React.js, Next.js, React Native, and TypeScript.",
  keywords: [
    "Akash S",
    "Frontend Developer",
    "React.js",
    "Next.js",
    "React Native",
    "TypeScript",
    "Tailwind CSS",
    "Portfolio",
  ],
  authors: [{ name: "Akash S" }],
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Akash S | Frontend Developer",
    description:
      "3.5+ years crafting scalable web & mobile platforms across FinTech, ESG, and Insurance.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const COLOR_SCHEME_INIT_SCRIPT = `
try {
  var saved = localStorage.getItem("color-scheme");
  var scheme = saved === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", scheme);
  var meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute("content", scheme);
} catch (e) {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <script
          dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }}
        />
      </head>
      <body className="min-h-full flex flex-col selection:bg-cyan-400/30 selection:text-inherit">
        <PostHogProvider>
          <MotionPreferencesProvider>{children}</MotionPreferencesProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
