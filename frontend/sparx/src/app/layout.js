import Sidebar from "@/components/Sidebar";
import "./globals.css";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
     
      <Analytics />

      <body className="font-Anta">
        <AuthProvider>
          <Sidebar />
          <div className="ml-20 transition-all duration-300">
            {children}
          </div>
        </AuthProvider>
    
      </body>
    </html>
  );
}
