"use client";
import {
  AppleIcon,
  FacebookIcon,
  GooglePlayIcon,
  InstagramIcon,
  Logo,
  TwitterXIcon, 
} from "@/assets";
import React, { useState } from "react";
import Link from "next/link";

const Footer = () => {
  const [fbIn, setFbIn] = useState(false);
  const [xIn, setXIn] = useState(false);
  const [IgIn, setIgIn] = useState(false);
  return (
    <footer id="contact" className=" bg-nuetral10 pt-[64px] pb-[125px]">
      <div className=" container mx-auto">
        <div className=" flex flex-col xl:flex-row items-start justify-between gap-8 xl:gap-0">
          <div className=" flex flex-col gap-[32px] w-[245px]">
            <Link href={"/"}>
              <Logo />
            </Link>

            <p className=" text-[20px] leading-[30px] font-normal text-mastBlue80">
              Converting digital assets to fiat made super easy.
            </p>
          </div>
          <div className=" flex flex-col md:flex-row gap-[56px]">
            <div className={" flex flex-col gap-[32px]"}>
              <h6 className=" text-header text-[18px] leading-[28px] font-semibold">
                Contact Us
              </h6>
              <div className=" flex flex-col gap-[16px]">
                <a
                  href="mailto:help@zella.africa"
                  className=" hover:text-primary90 leading-[30px] text-[20px] font-normal text-mastBlue80"
                >
                  help@zella.africa
                </a>
                {/* <a
                  href="tel:+"
                  className=" hover:text-primary90 leading-[30px] text-[20px] font-normal text-mastBlue80"
                >
                  +234 (0) 7058755361
                </a> */}
              </div>
            </div>
            <div className={" flex xl:hidden  flex-col gap-[32px]"}>
              <h6 className=" text-header text-[18px] leading-[28px] font-semibold">
                Legal
              </h6>
              <div className="flex flex-col gap-[16px]">
                <Link
                  className="leading-[30px] text-[20px] font-normal text-mastBlue80"
                  href={"/privacy-policy"}
                >
                  Privacy Policy
                </Link>
                <Link
                  className="leading-[30px] text-[20px] font-normal text-mastBlue80"
                  href={"/terms-of-use"}
                >
                  Terms of service
                </Link>
              </div>
            </div>
          </div>
          <div className={" flex flex-col gap-[32px]"}>
            <h6 className=" text-header text-[18px] leading-[28px] font-semibold">
              Social media
            </h6>
            <div className=" flex flex-col gap-[16px]">
              <Link
                onMouseEnter={() => {
                  setFbIn(true);
                }}
                onMouseLeave={() => {
                  setFbIn(false);
                }}
                href={"https://www.facebook.com/profile.php?id=61558656683519"}
              >
                <div className="hover:text-primary90 flex items-center gap-3">
                  <FacebookIcon color={fbIn && "#9C2097"} />
                  <p className="hover:text-primary90 text-paragraph text-[20px] leading-[30px] font-normal">
                    Facebook
                  </p>
                </div>
              </Link>

              <Link
                onMouseEnter={() => {
                  setIgIn(true);
                }}
                onMouseLeave={() => {
                  setIgIn(false);
                }}
                href={"https://www.instagram.com/zella.africa?igsh=bWVya21xNTdxbWRm"}
              >
                <div className=" flex items-center gap-3">
                  <InstagramIcon color={IgIn && "#9C2097"} />
                  <p className=" hover:text-primary90 text-paragraph text-[20px] leading-[30px] font-normal">
                    Instagram
                  </p>
                </div>
              </Link>
              <Link
                onMouseEnter={() => {
                  setXIn(true);
                }}
                onMouseLeave={() => {
                  setXIn(false);
                }}
                href={"https://x.com/zellaafrica?s=21&t=hZoyTihTqWDPxF3Aslh7Iw"}
              >
                <div className=" flex items-center gap-3">
                  <TwitterXIcon color={xIn && "#9C2097"} />
                  <p className="hover:text-primary90 text-paragraph text-[20px] leading-[30px] font-normal">
                    X (FKA Twitter)
                  </p>
                </div>
              </Link>
            </div>
          </div>
          <div className={" hidden xl:flex flex-col gap-[32px]"}>
            <h6 className=" text-header text-[18px] leading-[28px] font-semibold">
              Legal
            </h6>
            <div className="flex flex-col gap-[16px]">
              <Link
                className=" hover:text-primary90 cursor-pointer leading-[30px] text-[20px] font-normal text-mastBlue80"
                href={"/privacy-policy"}
              >
                Privacy Policy
              </Link>
              <Link
                className="hover:text-primary90 cursor-pointer leading-[30px] text-[20px] font-normal text-mastBlue80"
                href={"/terms-of-use"}
              >
                Terms of service
              </Link>
            </div>
          </div>
          <div className=" flex flex-col gap-4">
          <div>
                <a
                  href="https://play.google.com/store/apps/details?id=com.zellaafrica.zella"
                  target="_blank"
                >
                  <button className=" py-[10px] px-6 bg-primary90 rounded-[12px] flex items-center gap-[6px]">
                    <GooglePlayIcon />
                    <div className=" flex flex-col items-start">
                      <p className=" text-xs sm:text-sm font-normal leading-[18px] sm:leading-[21px] text-white">
                        GET IT ON
                      </p>
                      <p className=" text-sm sm:text-[18px] font-semibold leading-[21px] sm:leading-[21px] text-white">
                        Google Play
                      </p>
                    </div>
                  </button>
                </a>
              </div>
              <div className="flex flex-col">
              <a href="https://testflight.apple.com/join/p6uF5GSh" target="_blank" rel="noopener noreferrer">
              <button
                  disabled={true}
                  className=" py-[10px] px-6 bg-primary90 rounded-[12px] flex items-center gap-[6px]"
                >
                  <AppleIcon />
                  <div className=" flex flex-col items-start">
                    <p className=" text-xs sm:text-sm font-normal leading-[18px] sm:leading-[21px] text-white">
                      Download on
                    </p>
                    <p className=" text-sm sm:text-[18px] font-semibold leading-[21px] sm:leading-[21px] text-white">
                      App Store
                    </p>
                  </div>
                </button></a>
              
                {/* <i className="font-normal text-right items-end text-[16px] text-primary90">
                  Coming Soon!
                </i> */}
              </div>
            {/* <StoreButton
              icon={<GooglePlayIcon />}
              heading={"GET IT ON"}
              storeName={"Google Play"}
            />
            <StoreButton
              icon={<AppleIcon />}
              heading={"Download on"}
              storeName={"App Store"}
            /> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
