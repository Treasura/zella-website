
import FaqCard from "@/components/faqCard/FaqCard";
import React from "react";

const Faq = () => {
  return (
    <section id="faq" className=" bg-nuetral0 py-[116px]">
      <div className=" container mx-auto flex flex-col gap-[48px]">
        <div className=" flex flex-col gap-4">
          <h6 className=" text-paragraph font-semibold text-[36px] sm:text-[48px] leading-[44px] sm:leading-[60px]">
            Frequestly asked questions
          </h6>
          {/* <p className=" text-gray80 font-normal text-base sm:text-[24px] leading-6 sm:leading-[32px]">
            We’ve curated some answers for you.
          </p> */}
        </div>
        <div className=" grid gap-8  grid-cols-1 lg:grid-cols-2 ">
          <FaqCard
            question={"What cryptocurrencies do you support?"}
            answer={
              "At Zella, we support a wide range of cryptocurrencies, including but not limited to Bitcoin (BTC), Ethereum (ETH), Solana(SOL), Tether(USDT), and many others. We're constantly expanding our supported cryptocurrencies, so be sure to check our platform for the most up-to-date list"
            }
          />
          <FaqCard question={"What countries do you support for payout"} answer={"We facilitate cashouts in various countries across the globe. Currently, we support cashouts in [list of supported countries]. We're continuously working to expand our reach and provide our services to more regions."} />
          <FaqCard
            question={"How long does it take to convert crypto to cash"}
            answer={'We understand the importance of timely transactions. With Zella, you can convert your cryptocurrencies to cash quickly and efficiently. In most cases, the conversion process takes less than 5 minutes, ensuring a seamless experience for our users. However, please note that occasional downtimes or network congestion may cause slight delays.'}
          />
          <FaqCard
            question={"Do you hold assets during the conversion process?"}
            answer={'No, we do not hold your assets during the conversion process. Unlike traditional exchanges or platforms, Zella operates on a non-custodial basis. This means that you retain full control of your assets throughout the entire transaction. Your cryptocurrencies are securely transferred directly to your designated wallet or bank account without any intermediary holding onto them.'}
          />
          <FaqCard question={"Are your fees transparent?"} answer={"Absolutely. Transparency is paramount to us. We believe in providing our users with clear and upfront information about our fees. You can find detailed information regarding our fees on our platform, including conversion fees, transaction fees, and any other applicable charges. We strive to ensure that there are no hidden fees, so you can trust that you're getting a fair deal every time."} />
          <FaqCard question={"Is your platform compliant with regulations?"} answer={"Yes, Zella is committed to upholding the highest standards of regulatory compliance. We adhere to all relevant laws and regulations in the jurisdictions where we operate. Our platform employs robust security measures and compliance procedures to safeguard against money laundering, fraud, and other illicit activities. Rest assured that your transactions on Zella are conducted in compliance with applicable regulations, providing you with a secure and reliable service."} />
        </div>
      </div>
    </section>
  );
};

export default Faq;
