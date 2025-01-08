import { GooglePlayIcon } from "@/assets";
import React from "react";

const StoreButton = ({ icon, storeName, heading, disabled, link }) => {
  return (
    <button
      disabled={disabled}
      className=" py-[10px] px-6 bg-primary90 rounded-[12px] flex items-center gap-[6px]"
    >
      {icon}
      <a href={link}>
        <div className=" flex flex-col items-start">
          <p className=" text-xs sm:text-sm font-normal leading-[18px] sm:leading-[21px] text-white">
            {heading}
          </p>
          <p className=" text-sm sm:text-[18px] font-semibold leading-[21px] sm:leading-[21px] text-white">
            {storeName}
          </p>
        </div>
      </a>
    </button>
  );
};

export default StoreButton;
