import Navbar from "@/components/navbar/Navbar"
import "../globals.css";
import Footer from "@/components/footer/Footer";


export const metadata = {
  title: "Zella.Africa - Sell your digital assets assets seamlessly",
  description: 'Zella.Africa gives you access to an easy and secure way of turning your digital assets into fiat'
};

export default function PrivacyLayout({ children }) {
 return (
    <html lang="en">
      
      <body><Navbar privacyLayout={true} /> {children}<Footer/> </body>
    </html>
  )
}
