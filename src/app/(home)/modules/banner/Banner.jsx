import {
  AppleIcon,
  Eclipse04Icon,
  Ecllipse3Icon,
  GooglePlayIcon,
} from "@/assets";
import StoreButton from "@/components/storeButton/StoreButton";
import Image from "next/image";
import React from "react";

const Banner = () => {
  return (
    <div className="bg-[#FDF7FD]">
      <div className=" grid grid-cols-2 container mx-auto ">
        <div className=" pt-[131px] flex flex-col gap-8 ">
          <h1 className=" text-[64px] font-semibold text-paragraph leading-[80px]">
            Sell your crypto assets{" "}
            <span className=" text-primary90 italic">seamlessly. </span>{" "}
          </h1>
          <div className=" flex flex-col gap-10 w-[567px]">
            <p className=" text-[24px] font-normal text-gray80 leading-[32px]">
              Zella Africa gives you access to an easy and secure way of turning
              your digital assets into cash instantly.
            </p>
            <div className=" flex items-center gap-6">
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
        <div className="relative  mt-[71px] ml-[70px]">
          <div className=" z-10 relative bg-[url('/banner-img.png')] bg-cover bg-no-repeat w-[659px] h-[720px] "></div>
          <div className=" absolute left-[-40px] top-[-4px]">
            <Ecllipse3Icon />
          </div>
          <div className=" absolute bottom-[0px] right-[-80px]">
            <Eclipse04Icon />
          </div>{" "}
        </div>
      </div>
    </div>
  );
};

export default Banner;
