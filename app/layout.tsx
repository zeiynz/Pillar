import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";

const sfProDisplay = localFont({
  src: [
    {
      path: "../public/fonts/sf-pro-display-regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/sf-pro-display-medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/sf-pro-display-bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sf-pro-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zeiyn: Tech, AI, Finance, and Career Insights",
  description: "[PLACEHOLDER] <Entrepreneur></Entrepreneur>.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sfProDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
