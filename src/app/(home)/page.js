import Banner from "@/app/(home)/modules/banner/Banner";
import Navbar from "@/components/navbar/Navbar";
import Image from "next/image";
import Bridge from "./modules/bridge/Bridge";
import HowItWorks from "./modules/howItWorks/HowItWorks";
import AboutUs from "./modules/aboutUs/AboutUs";
import Faq from "./modules/faq/Faq";
import Footer from "@/components/footer/Footer";
import TawkToWidget from "@/components/tawkToWidget/TawkToWidget";

export default function Home() {
  return (
    <>
      <Navbar />
      <Banner />
      <Bridge />
      <HowItWorks />
      <AboutUs />
      <Faq />
    </>
  );
}
