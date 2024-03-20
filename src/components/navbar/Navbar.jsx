
import { Logo } from "@/assets";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className=" bg-[#FDF7FD]">
      <div className=" flex items-center justify-between container mx-auto py-8">
      <Link href={'/'} >
      <Logo/>
      </Link>
 

        <div className=" flex items-center gap-[48px]">
          <Link href={"#howItWOrks"}>How it works</Link>
          <Link href={"#aboutUs"}>About Us</Link>
          <Link href={"#faq"}>FAQs</Link>
          <Link href={"#contact"}>Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
