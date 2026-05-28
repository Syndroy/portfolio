import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider"
import { ViewTransitions } from "next-view-transitions";
import Navbar from "../components/common/Navbar";
import { Quote } from "@/components/common/Quote";
import Footer from "@/components/common/Footer";
import FloatingChatWidget from "@/components/common/Chatbot";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Syndroy's Portfolio built using nextjs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PVP5FDS4L7"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PVP5FDS4L7');
          `}
        </Script>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
                  <ViewTransitions>
        <Navbar/>
        {children}
        <FloatingChatWidget/>
        <Quote/>
        <Footer/>
        </ViewTransitions>
        </ThemeProvider>
      </body>
    </html>
  );
}
