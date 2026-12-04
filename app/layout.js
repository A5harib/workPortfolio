import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { MotionProvider } from "@/components/MotionProvider";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata = {
  title: "Asharib Hashmi, full-stack developer",
  description:
    "Full-stack developer in Lahore. Client sites, the Moxel analytics product, a Rust GPU renderer and forecasting bots.",
  openGraph: {
    title: "Asharib Hashmi, full-stack developer",
    description:
      "Client sites, the Moxel analytics product, a Rust GPU renderer and forecasting bots.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0b0b0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${archivo.variable}`}
    >
      <body>
        <ConvexClientProvider>
          <MotionProvider>{children}</MotionProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
