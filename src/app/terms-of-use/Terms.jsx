"use client"
import React, { useEffect, useState } from "react";
import Aside from "./modules/Aside";
import MainContent from "./modules/MainContent";

const Terms = () => {
    const [activeLink, setActiveLink] = useState('general')
  

  return (
    <div className="  pt-[72px] pb-[124px]  bg-[#FDF7FD]  relative">
      <div className=" flex lg:gap[80px] container  gap-[100px] relative">
        <Aside activeLink={activeLink} setActiveLink={setActiveLink} />

        <MainContent activeLink={activeLink} setActiveLink={setActiveLink} />
      </div>
    </div>
  );
};

export default Terms;
