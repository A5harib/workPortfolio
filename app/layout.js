import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata = {
  title: "Asharib Hashmi, full-stack developer",
  description:
    "Full-stack developer in Lahore. Client sites, Moxel analytics, and the Rust and Node tools behind them.",
  openGraph: {
    title: "Asharib Hashmi, full-stack developer",
    description:
      "Client sites, Moxel analytics, and the Rust and Node tools behind them.",
    type: "website",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f2ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0f0d" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <ConvexClientProvider>
          <MotionProvider>{children}</MotionProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
