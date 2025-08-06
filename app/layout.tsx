import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import ResponsiveNav from "@/components/Home/Navbar/ResponsiveNav";
import Footer from "@/components/Home/FooterSection/Footer";
import ScrollTop from "@/components/Helper/ScrollTop";

const fonts = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: "Let's Travel Where You Want",
  description: "This is a travel page",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" > 
      <body className={`${fonts.className} antialiased`}>
        <ResponsiveNav />
        {children}
        <Footer/>
        <ScrollTop/>
      </body>
    </html>
  );
}
