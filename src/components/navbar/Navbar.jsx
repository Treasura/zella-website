"use client";
import {
  AppleIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  GooglePlayIcon,
  Logo,
} from "@/assets";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import ReactPortal from "../portal/ReactPortal";
import StoreButton from "../storeButton/StoreButton";
import "aos/dist/aos.css"
import Aos from "aos";

const Navbar = ({privacyLayout}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(()=>{
    Aos.init({
      offset: 50,
      duration: 400,
      easing: 'ease-in-sine',
      delay: 0,
      
    });
  }, [])


  const links = [""];
  return (
    <nav className=" bg-[#FDF7FD]">
      <div className=" flex items-center justify-between container mx-auto py-8 relative">
        <Link href={"/"}>
          <Logo />
        </Link>

        <div className=" lg:flex items-center gap-[48px] hidden">
          <Link
            className=" hover:text-[#9C2097] text-[20px] leading-[30px] font-normal"
            href={privacyLayout ? '/' :"#howItWOrks"}
          >
            How it works
          </Link>
          <Link
            className=" hover:text-[#9C2097] text-[20px] leading-[30px] font-normal"
            href={ privacyLayout ? '/' : "#aboutUs"}
          >
            About Us
          </Link>
          <Link
            className=" hover:text-[#9C2097] text-[20px] leading-[30px] font-normal"
            href={privacyLayout ? '/' :"#faq"}
          >
            FAQs
          </Link>
          <Link
            className=" hover:text-[#9C2097] text-[20px] leading-[30px] font-normal"
            href={privacyLayout ? '/' :"#contact"}
          >
            Contact
          </Link>
        </div>
        <div
          onClick={() => {
            setIsOpen(!isOpen);
          }}
          className=" flex lg:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 12H21M3 6H21M3 18H21"
              stroke="#5D005A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div
        className={` z-20 fixed ${
          isOpen ? ` left-0` : " left-[100%]"
        } right-0 top-0 bottom-0  bg-[#FDF7FD] min-h-[100vh] transition-[2s] flex flex-col gap-[28px] container`}
      >
        <div className=" flex items-center justify-between py-8 relative">
          <Link href={"/"}>
            <Logo />
          </Link>
          <div
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            className=" flex lg:hidden"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="#5D005A"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        <div className=" flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Link
              onClick={()=>{
                setIsOpen(!isOpen)
              }}
              className="text-[16px] leading-[24px] font-normal p-4 bg-white rounded-[12px] flex flex-row items-center justify-between "
              href={"#howItWOrks"}
            >
              How it works{" "}
              <div>
                <ChevronRightIcon />
              </div>
            </Link>
            <Link
              className=" text-[16px] leading-[24px] font-normal p-4 bg-white rounded-[12px] flex flex-row items-center justify-between "
              href={"#aboutUs"}
              onClick={()=>{
                setIsOpen(!isOpen)
              }}
            >
              About us
              <div>
                <ChevronRightIcon />
              </div>
            </Link>
            <Link
              onClick={()=>{
                setIsOpen(!isOpen)
              }}
              className=" text-[16px] leading-[24px] font-normal p-4 bg-white rounded-[12px] flex flex-row items-center justify-between "
              href={"#faq"}
            >
              FAQs
              <div>
                <ChevronRightIcon />
              </div>
            </Link>
            <Link
              onClick={()=>{
                setIsOpen(!isOpen)
              }}
              className=" text-[16px] leading-[24px] font-normal p-4 bg-white rounded-[12px] flex flex-row items-center justify-between "
              href={"#contact"}
            >
              Contact
              <div>
                <ChevronRightIcon />
              </div>
            </Link>
          </div>
          <div className=" flex flex-row justify-center items-center gap-4 sm:gap-6">
            <StoreButton
            link="https://play.google.com/store/apps/details?id=com.zellaafrica.zella"
              icon={<GooglePlayIcon />}
              heading={"GET IT ON"}
              storeName={"Google Play"}
            />
            <StoreButton
            link="https://apps.apple.com/ng/app/zella-africa/id6714482942"
              icon={<AppleIcon />}
              heading={"GET IT ON"}
              storeName={"Apple Store"}
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
