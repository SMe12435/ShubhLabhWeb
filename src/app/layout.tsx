import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Shubh Labh — Your Calls, Your Memory, Your Profit",
  description:
    "A small device for Indian businessmen who live on phone calls. Records every conversation, extracts orders, and makes sure nothing slips through the cracks.",
  keywords: [
    "call recording device",
    "Indian business",
    "field sales India",
    "order tracking",
    "AI call summaries",
    "Shubh Labh",
  ],
  openGraph: {
    title: "Shubh Labh — Your Calls, Your Memory, Your Profit",
    description:
      "A small device that sticks to your phone. Records every call. Extracts every order. Built for the Indian businessman.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <body className="min-h-screen bg-cream text-text font-sans">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
