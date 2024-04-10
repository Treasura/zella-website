import { GooglePlayIcon } from "@/assets";
import React from "react";

const StoreButton = ({ icon, storeName, heading }) => {
  return (
    <button className="sm:h-[72px] w-[182px] sm:w-[220px] h-[54px] px-6 bg-primary90 rounded-[12px] flex items-center gap-[10px]">
      {icon}
      <div className=" flex flex-col items-start gap-0 sm:gap-[4px]">
        <p className=" text-xs sm:text-sm font-normal leading-[18px] sm:leading-[21px] text-white">
          {heading}
        </p>
        <p className=" text-sm sm:text-[18px] font-semibold leading-[24px] sm:leading-[28px] text-white">
          {storeName}
        </p>
      </div>
    </button>
  );
};

export default StoreButton;
