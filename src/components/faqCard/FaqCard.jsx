"use client";
import { ChevronDownIcon } from "@/assets";
import React, { useState } from "react";

const FaqCard = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleFAQ = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      data-aos="fade-up"
      onClick={() => {
        toggleFAQ();
      }}
      className={`  `}
    >
      <div    className={` flex flex-col ${
        true ? "gap-[10px]" : "gap-0"
      } py-[21px] px-8 ${isOpen ? " bg-white" : "bg-white"}
      ${isOpen ? " max-h-[400px]" : "max-h-[71px]"}
      cursor-pointer transition-all duration-500 rounded-[12px] border-[#ECEDEF] border-[1px] `}>
        <div className=" flex flex-row items-center justify-between ">
          <p className=" text-base sm:text-[20px] font-medium leading-6 sm:leading-[30px] text-header">
            {question}
          </p>
          <div
            className={`${
              isOpen ? "rotate-180" : "rotate-0"
            } transition-all duration-500`}
          >
            <ChevronDownIcon color={isOpen ? "#FF5E15" : "#292D32"} />
          </div>
        </div>

        <div className={` overflow-hidden   duration-500`}>
          <p className="leading=[21px] sm:leading-[24px] text-gray-700 text-sm sm:text-base font-normal ">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FaqCard;
