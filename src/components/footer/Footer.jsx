import {
  AppleIcon,
  FacebookIcon,
  GooglePlayIcon,
  InstagramIcon,
  Logo,
  TwitterXIcon,
} from "@/assets";
import React from "react";
import StoreButton from "../storeButton/StoreButton";
import Link from "next/link";

const Footer = () => {
  return (
    <footer id="contact" className=" bg-nuetral10 pt-[64px] pb-[125px]">
      <div className=" container mx-auto">
        <div className=" flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-0">
          <div className=" flex flex-col gap-[32px] w-[245px]">
            <Logo />
            <p className=" text-[20px] leading-[30px] font-normal text-mastBlue80">
              Converting crypto to cash made super easy.
            </p>
          </div>
          <div className=" flex flex-col md:flex-row gap-[56px]">
            <div className={" flex flex-col gap-[32px]"}>
              <h6 className=" text-header text-[18px] leading-[28px] font-semibold">
                Contact Us
              </h6>
              <div className=" flex flex-col gap-[16px]">
                <p className="leading-[30px] text-[20px] font-normal text-mastBlue80">
                  hellozella@gmail.com
                </p>
                <p className="leading-[30px] text-[20px] font-normal text-mastBlue80">
                  +234 (0) 7058755361
                </p>
              </div>
            </div>
            <div className={" flex lg:hidden  flex-col gap-[32px]"}>
              <h6 className=" text-header text-[18px] leading-[28px] font-semibold">
                Legal
              </h6>
              <div className="flex flex-col gap-[16px]">
                <Link
                  className="leading-[30px] text-[20px] font-normal text-mastBlue80"
                  href={""}
                >
                  Privacy Policy
                </Link>
                <Link
                  className="leading-[30px] text-[20px] font-normal text-mastBlue80"
                  href={""}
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
              <div className=" flex items-center gap-3">
                <FacebookIcon />
                <p className=" text-paragraph text-[20px] leading-[30px] font-normal">
                  Facebook
                </p>
              </div>
              <div className=" flex items-center gap-3">
                <InstagramIcon />
                <p className=" text-paragraph text-[20px] leading-[30px] font-normal">
                  Instagram
                </p>
              </div>
              <div className=" flex items-center gap-3">
                <TwitterXIcon />
                <p className=" text-paragraph text-[20px] leading-[30px] font-normal">
                  X (FKA Twitter)
                </p>
              </div>
            </div>
          </div>
          <div className={" hidden lg:flex flex-col gap-[32px]"}>
            <h6 className=" text-header text-[18px] leading-[28px] font-semibold">
              Legal
            </h6>
            <div className="flex flex-col gap-[16px]">
              <Link
                className="leading-[30px] text-[20px] font-normal text-mastBlue80"
                href={""}
              >
                Privacy Policy
              </Link>
              <Link
                className="leading-[30px] text-[20px] font-normal text-mastBlue80"
                href={""}
              >
                Terms of service
              </Link>
            </div>
          </div>
          <div className=" flex flex-col gap-4">
            <StoreButton
              icon={<GooglePlayIcon />}
              heading={"GET IT ON"}
              storeName={"Google Play"}
            />
            <StoreButton
              icon={<AppleIcon />}
              heading={"Download on"}
              storeName={"App Store"}
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
