import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Food Truck | Street Food Reinvented",
  description:
    "Premium street food crafted with fire and passion. Smash burgers, fire oven pizzas, and loaded sandwiches — made fresh to order.",
  keywords: ["food truck", "smash burger", "pizza", "sandwich", "street food", "fresh", "grilled"],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Food Truck",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FF7043",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans antialiased`} suppressHydrationWarning>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
