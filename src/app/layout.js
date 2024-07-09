import { Inter, Roboto } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import TawkToWidget from "@/components/tawkToWidget/TawkToWidget";


const inter = Inter({ subsets: ["latin"] });


const graphik = localFont({
  src: [
    {
      path: "../fonts/GraphikRegular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/GraphikMedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/GraphikSemibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/GraphikBold.otf",
      weight: "700",
      style: "normal",
    },
  ],
});



export const metadata = {
  title: "Zella.Africa - Sell your digital assets assets seamlessly",
  description: 'Zella.Africa gives you access to an easy and secure way of turning your digital assets into fiat'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      
      <body className={graphik.className}>

        {children}
        <Footer />

        <TawkToWidget/>
      </body>
    </html>
  );
}
