import React from "react";

const BridgeCards = ({ icon, title, description, bgColor, type }) => {

  return (
    <div     data-aos="fade-up" className={` flex flex-col gap-6 rounded-[32px] p-6 ${type === 1 ? 'bg-[#FDF7FD]' :'bg-[#FFFAF0]' }`}>
      <div className={` w-[72px] h-[72px] ${type === 1 ? ' bg-nuetral10' : ' bg-[#FFF6E5]'}   rounded-full flex items-center justify-center`}>
        {icon}
      </div>

      <div className=" gap-4 flex flex-col">
        <h6 className=" text-header text-[20px] sm:text-[30px] leading-[30px] sm:leading-[38px] font-medium">
          {title}
        </h6>
        <p className=" text-mastBlue80 text-sm sm:text-[24px] leading-[21px] sm:leading-[32px] font-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

export default BridgeCards;
