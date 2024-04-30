import React from "react";

const MissionCard = ({ number, title, description }) => {
  return (
    <div
    data-aos="fade-up"
      className={`rounded-[16px] py-8 px-[24px] bg-[#140014] flex flex-col gap-10 `}
    >
      <h5 className=" text-primary40  text-[36px] sm:text-[48px] leading-[44px] sm:leading-[48px] font-normal ">
        {number}
      </h5>
      <div className=" flex flex-col gap-[11px]">
        <h6 className=" text-nuetral0 text-[24px] sm:text-[30px] leading-8 sm:leading-[38px] font-normal ">
          {title}
        </h6>
        <p className=" text-nuetral10 text-[12px] sm:text-[18px] leading-[18px] sm:leading-[28px] font-normal ">
          {description}
        </p>
      </div>
    </div>
  );
};

export default MissionCard;
