import InitScroll from "@/components/scroll/InitScroll";
import "../public/css/styles.css";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { Urbanist } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import LenisSmoothScroll from "@/components/scroll/LenisSmoothScroll";
import ScrollTop from "@/components/scroll/ScrollTop";
import CustomCursor from "@/components/ui/CustomCursor";
import EasterEggOverlay from "@/components/ui/EasterEggOverlay";
import { siteMeta } from "@/data/homepage";
import { Metadata } from "next";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.url),
  title: {
    default: siteMeta.title,
    template: `%s | Tim De Smet`,
  },
  description: siteMeta.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    url: siteMeta.url,
    siteName: "Tim De Smet",
    type: "website",
    images: [
      {
        url: "/img/works/onetagger.jpg",
        width: 1400,
        height: 1050,
        alt: "Tim De Smet selected work preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
    images: ["/img/works/onetagger.jpg"],
  },
  icons: {
    icon: [
      { url: "/img/favicon/favicon.ico" },
      { url: "/img/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/img/favicon/apple-touch-icon.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      color-scheme="dark"
      suppressHydrationWarning
      className="js flexbox flexboxlegacy canvas canvastext webgl no-touch geolocation postmessage no-websqldatabase indexeddb hashchange history draganddrop websockets rgba hsla multiplebgs backgroundsize borderimage borderradius boxshadow textshadow opacity cssanimations csscolumns cssgradients cssreflections csstransforms csstransforms3d csstransitions fontface generatedcontent video audio localstorage sessionstorage webworkers no-applicationcache svg inlinesvg smil svgclippaths"
    >
      <body className={urbanist.variable}>
        <GoogleTagManager gtmId={GTM_ID} />
        {children}
        <LenisSmoothScroll />
        <ScrollTop />
        <CustomCursor />
        <EasterEggOverlay />
        <InitScroll />
      </body>
    </html>
  );
}
