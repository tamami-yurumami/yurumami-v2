import type { Metadata } from "next";
import { Alegreya_Sans_SC, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import CurtainTransition from "../components/CurtainTransition";

const alegreyaSansSC = Alegreya_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-alegreya-sans-sc",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  title: "Hatano Tamami | Multilingual Digital Content Creator & Strategist",
  description: "点々としているSNSでの発信やHPを繋げて、ビジネスを広げるお手伝いをいたします。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${alegreyaSansSC.variable} ${notoSansJP.variable} min-h-screen font-sans selection:bg-yellow`}>
        <Header />

        <CurtainTransition />
          {children}

      </body>
    </html>
  );
}
