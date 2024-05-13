import { CoinsHandIcon, FaceIcon, LockIcon, ZapIcon } from "@/assets";
import BridgeCards from "@/components/bridgeCards/BridgeCards";
import React from "react";

const Bridge = () => {
  return (
    <section className=" container mx-auto py-[116px] flex flex-col gap-[56px]">
      <div className=" flex justify-center">
        <div className="flex flex-col gap-8 items-center ">
          <p className=" text-center text-paragraph text-[36px] sm:text-[48px] font-semibold leading-[44px] sm:leading-[60px] w-full lg:w-[656px]">
            We bridge the gap between you and{" "}
            <span className=" text-primary90 italic">your assets. </span>{" "}
          </p>
          <p className=" text-center text-gray80 font-normal leading-6 sm:leading-8 text-[16px] sm:text-[24px]  w-full lg:w-[541px]">
            Zella.Africa gives you access to an easy and secure way of turning
            your digital assets into fiat instantly.
          </p>
        </div>
      </div>
      <div className=" grid grid-cols-1 lg:grid-cols-2 sm:gap-x-8  gap-y-4 sm:gap-y-[42px]">
        <BridgeCards
          type={1}
          icon={<CoinsHandIcon />}
          title={"Best Rate"}
          description={
            "Easily sell your digital assets at the best and competitive rates in the market."
          }
        />

        <BridgeCards
          icon={<ZapIcon />}
          title={"Fast Transactions"}
          description={
            " Receive funds directly into your bank account within 60 seconds."
          }
        />

        <BridgeCards
          icon={<LockIcon />}
          title={"Secure Platform"}
          description={
            "Easily sell your digital asset with enhanced safeguard protocol against unauthorized access and fraudulent activities"
          }
        />
        <BridgeCards
          type={1}
          icon={<FaceIcon />}
          title={"User-Friendly Interface"}
          description={
            "Zella’s intuitive design makes it simple for anyone to sell digital assets."
          }
        />
      </div>
    </section>
  );
};

export default Bridge;
