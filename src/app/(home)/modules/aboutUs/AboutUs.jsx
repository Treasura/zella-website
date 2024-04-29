import MissionCard from "@/components/missionCard/MissionCard";
import React from "react";

const AboutUs = () => {
  return (
    <section id="aboutUs" className=" bg-paragraph  py-[93px]">
      <div className=" container mx-auto flex flex-col gap-[56px]">
        <div className="">
        <div className=" gap-4 flex flex-col w-[100%] md:w-[800px]">
          <h6 className="leading-[30px} sm:leading-[32px] text-[20px] sm:text-[24px] font-normal text-nuetral0 ">
            About Us
          </h6>
          <p className=" text-[35px] sm:text-[48px] font-semibold text-nuetral0  leading-[44px] sm:leading-[60px]">
            We’re bridging the gap between you and your crypto assets
          </p>
        </div>
        <div className=" gap-6 flex flex-col w-full sm:w-[477px]">
            <h6 className=" leading-[44px] text-[36px] font-medium text-neutral-50">
              OUR MISSION
            </h6>
            <p className=" text-[20px] font-normal  text-nuetral0 leading-[30px]">
              We’re on a mission to make it easier for people to convert assets
              and receive cash without stress.
            </p>
          </div>
        </div>
      
        {/* <div className=" h-3 border-t-[1px] border-b-[1px] border-dotted border-primary50" /> */}
        <div className=" flex flex-col gap-[78px]">
        


          <div className=" flex justify-end">
            <div className=" flex flex-col gap-4 sm:gap-8 w-[844px]">
              <div className=" grid grid-cols-1 gap-y-4 sm:gap-y-8 lg:grid-cols-2 lg:gap-x-8 ">
                <MissionCard
                  number={"01"}
                  title={"Quick Transfers: "}
                  description={
                    "Zella makes it easy to convert cryptocurrencies like Bitcoin into your local currency in fast and seamless, giving you a smooth experience."
                  }
                />
                <MissionCard
                  number={"02"}
                  title={"No Wallet Services: "}
                  description={
                    "Unlike other apps, we don't hold onto your money in a wallet. This means you're less likely to encounter any fraudulent activity while using the app"
                  }
                />
              </div>
              {/* <MissionCard
                number={"03"}
                title={"Enhanced Security: "}
                description={
                  "At Zella, your safety is our priority. We've implemented top-notch security measures to protect your transactions and personal information. With encryption protocols and advanced authentication methods, you can trust that your assets are secure while using our platform."
                }
              /> */}
              <div className=" grid gap-y-4 sm:gap-y-8  grid-cols-1 lg:grid-cols-2 lg:gap-x-8">
              <MissionCard
                  number={"03"}
                  title={"24/7 Support: "}
                  description={
                    "We take your financial matters seriously. That's why they have a well-trained customer support team ready to assist you with any concerns you may have."
                  }
                />
                <MissionCard
                  number={"04"}
                  title={"Security Measures: "}
                  description={
                    "Unlike other apps, we don't hold onto your money in a wallet. This means you're less likely to encounter any fraudulent activity while using the app"
                  }
                />
             
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
