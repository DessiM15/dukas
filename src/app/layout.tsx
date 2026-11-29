import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/Store";
import { DuskController } from "@/components/DuskController";
import { Header } from "@/components/Header";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { ReviewSwitch } from "@/components/ReviewSwitch";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "DUKAS — Made in Hellas", template: "%s — DUKAS" },
  description:
    "DUKAS. Luxury shoes designed by Doukas Chatzidoukas and made by hand in Greece since 2003.",
};

export const viewport: Viewport = {
  themeColor: "#0c0b0a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* Runs before first paint so the chosen mood never flashes.
   ?mood=dusk or ?mood=noir in the address sets and saves it. */
const moodScript = `(function(){try{var q=new URLSearchParams(location.search).get('mood');var m=(q==='dusk'||q==='noir')?q:localStorage.getItem('dukas-mood');if(q===m&&m)localStorage.setItem('dukas-mood',m);document.documentElement.dataset.mood=m==='dusk'?'dusk':'noir';}catch(e){document.documentElement.dataset.mood='noir';}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-mood="noir" className={`${bodoni.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: moodScript }} />
      </head>
      <body className="min-h-dvh">
        <StoreProvider>
          <DuskController />
          <Header />
          <main>{children}</main>
          <Footer />
          <BagDrawer />
          <ReviewSwitch />
        </StoreProvider>
      </body>
    </html>
  );
}
