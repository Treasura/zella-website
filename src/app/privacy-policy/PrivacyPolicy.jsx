"use client";
import React, { useEffect, useRef, useState } from "react";
import Aside from "./modules/Aside";
import MainContent from "./modules/MainContent";

const PrivacyPolicy = () => {
  const [activeLink, setActiveLink] = useState("general");
  const [scrolledSection, setScrolledSection] = useState("");

  return (
    <div className="  pt-[72px] pb-[124px]  bg-[#FDF7FD]  relative">
      <div className=" flex lg:gap[80px] container  gap-[100px] relative">
        <Aside
          setScrolledSection={setScrolledSection}
          scrolledSection={scrolledSection}
          activeLink={activeLink}
          setActiveLink={setActiveLink}
        />

        <MainContent      setScrolledSection={setScrolledSection}
          scrolledSection={scrolledSection} activeLink={activeLink} setActiveLink={setActiveLink} />
      </div>
    </div>
  );
};

export default PrivacyPolicy;
