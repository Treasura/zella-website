import { GooglePlayIcon } from "@/assets";
import React from "react";

const StoreButton = ({ icon, storeName, heading }) => {
  return (
    <button className=" py-[10px] px-6 bg-primary90 rounded-[12px] flex items-center gap-[10px]">
      {icon}
      <div className=" flex flex-col items-start">
        <p className=" text-sm font-normal leading-[21px] text-white">
          {heading}
        </p>
        <p className=" text-[18px] font-semibold leading-[28px] text-white">
          {storeName}
        </p>
      </div>
    </button>
  );
};

export default StoreButton;
