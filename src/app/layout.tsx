import type { Metadata } from "next";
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
