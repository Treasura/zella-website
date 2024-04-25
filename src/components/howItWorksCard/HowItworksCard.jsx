import React from "react";

const HowItworksCard = ({ number, title, description, lastItem }) => {
  return (
    <div     data-aos="fade-up" className={` z-10 rounded-[32px] py-3 px-10 ${lastItem ? ' bg-paragraph' : ' bg-nuetral10'}`}>
      <div className=" w-full sm:w-[417px] flex flex-col gap-0 lg:gap-3 ">
        <h5 className=" text-primary40 text-[20px] sm:text-[36px] font-medium leading-[44px]">
          {number}
        </h5>
        <h6 className={ `${lastItem ? ' text-white' : 'text-header' } text-[20px]  sm:text-[30px] font-medium leading-[38px]`}>
          {title}
        </h6>
        <p className={` ${lastItem ? ' text-white' : 'text-mastBlue80'} text-[14px]   sm:text-[20px] font-normal leading-[30px]`}>
          {description}
        </p>
      </div>
    </div>
  );
};

export default HowItworksCard;
