"use client";
import React, { useState } from "react";
import Aside from "./modules/Aside";
import MainContent from "./modules/MainContent";
import PrivacyPolicy from "./PrivacyPolicy";
import Navbar from "@/components/navbar/Navbar";

const page = () => {
  return (
    <>
      <Navbar privacyLayout={true} />
      <PrivacyPolicy />
    </>
  );
};

export default page;
