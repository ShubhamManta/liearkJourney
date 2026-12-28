import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import ReduxProvider from "./redux/provider";
import AppCookiesProvider from "./components/CookiesProvider";
import { ToastProvider } from "./components/ToastProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "LieArkJourney — Travel Hotel Stories & Stays",
  description:
    "Discover curated travel journals, resort stories, and mountain escapes published directly by partner hotels across the Himalayas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#faf9f6] text-[#171614] selection:bg-[#1b4332]/15 selection:text-[#1b4332]">
        <ReduxProvider>
          <AppCookiesProvider>
            <ToastProvider>{children}</ToastProvider>
          </AppCookiesProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
