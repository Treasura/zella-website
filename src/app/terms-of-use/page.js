"use client";
import React, { useState } from "react";
import Aside from "./modules/Aside";
import MainContent from "./modules/MainContent";
import PrivacyPolicy from "./Terms";
import Navbar from "@/components/navbar/Navbar";
import Terms from "./Terms";

const page = () => {
  return (
    <>
      <Navbar privacyLayout={true} />
      <Terms />
    </>
  );
};

export default page;
