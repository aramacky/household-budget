import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "./context/StoreContext";
import { NavBar } from "./components/layout/NavBar";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "家計簿",
  description: "残高予測家計簿アプリ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <StoreProvider>
          <main className="flex-1 pb-16">{children}</main>
          <NavBar />
        </StoreProvider>
      </body>
    </html>
  );
}
