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
      <div
        className={` flex flex-col gap-[10px]
        } py-[21px] px-8  overflow-hidden 
      cursor-pointer transition-all duration-500 bg-white rounded-[12px] border-[#ECEDEF] border-[1px] `}
      >
        <div className="transition-all flex flex-row items-center justify-between ">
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
        {isOpen && (
          <div
          
          >
            <p className="leading=[21px] sm:leading-[24px] text-gray-700 text-sm sm:text-base font-normal ">
              {answer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FaqCard;
