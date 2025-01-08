import {
  AppleIcon,
  Ellipse04Icon,
  Ellipse04IconSmall,
  Ellipse3IconBig,
  Ellipse3IconSmall,
  GooglePlayIcon,
} from "@/assets";
import React from "react";

const Banner = () => {
  return (
    <div className="bg-[#FDF7FD]">
      <div className=" grid grid-cols-1 m-0 sm:container lg:grid-cols-2 mx-auto  ">
        <div className="pt-[52px] container sm:m-0 lg:pt-[131px] flex flex-col gap-4 sm:gap-8 ">
          <div className="lg:w-[567px] w-full">
            <h1 className=" text-[36px] sm:text-[64px] font-semibold text-paragraph leading-[44px] sm:leading-[80px]">
              Sell your digital assets{" "}
              <span className=" text-primary90 italic">seamlessly. </span>{" "}
            </h1>
          </div>

          <div className=" flex flex-col gap-8 sm:gap-10 lg:w-[567px] w-full">
            <p className=" text-[16px] sm:text-[24px] font-normal text-gray80 leading-[24px] md:leading-[32px]">
              Zella.Africa gives you access to an easy and secure way of turning
              your digital assets into fiat instantly.
            </p>
            <div className=" flex flex-row items-start gap-4 sm:gap-6">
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
                <a href="http:/https://testflight.apple.com/join/p6uF5GSh" target="_blank" rel="noopener noreferrer">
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
                  
                </button>
                </a>
               
              </div>
            </div>
          </div>
        </div>
        <div className="relative mt-[47px] flex justify-end  lg:mt-[71px] lg:ml-[71px] w-full   sm:w-[428px]  h-[498px] lg:w-[528px]  lg:h-[598px]  xl:w-[659px]  xl:h-[725px]">
          <div className=" z-10 relative bg-[url('/banner-img.png')] bg-cover bg-no-repeat w-full h-full "></div>
          {/* <div className=" relative z-10 bg-blac">
          <Image src={'/banner-img.png'} alt="" width={740} height={704}  />
          </div> */}
          <div className=" hidden sm:flex absolute left-[-40px] top-[-4px]">
            <Ellipse3IconBig />
          </div>
          <div className=" hidden sm:flex absolute bottom-[0px] right-[0px]">
            <Ellipse04Icon />
          </div>{" "}
          <div className=" sm:hidden absolute left-[-20px] top-[-4px]">
            <Ellipse3IconSmall />
          </div>
          <div className="sm:hidden absolute bottom-[0px] right-[0px]">
            <Ellipse04IconSmall />
          </div>{" "}
        </div>
      </div>
    </div>
  );
};

export default Banner;
