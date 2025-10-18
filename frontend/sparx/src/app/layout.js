import Header from "@/components/Header";
import "./globals.css";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
     
      <Analytics />

      <body className="font-Anta ">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
