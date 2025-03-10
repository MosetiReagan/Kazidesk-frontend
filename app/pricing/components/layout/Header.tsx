import React from "react";
import Logo from "@/components/ui/Logo";

const Header: React.FC = () => {
  return (
    <div className="bg-[rgba(179,68,61,1)] flex w-full max-w-[1300px] items-center gap-[40px_100px] font-normal justify-between flex-wrap px-[22px] py-[15px] rounded-[35px] max-md:max-w-full max-md:px-5">
      <Logo />
      <div className="self-stretch flex min-w-60 gap-[40px_74px] text-base leading-[1.2] flex-wrap my-auto max-md:max-w-full">
        <div className="flex min-w-60 items-center gap-6 text-white flex-wrap max-md:max-w-full">
          <div className="self-stretch gap-2.5 whitespace-nowrap my-auto p-2.5">
            Home
          </div>
          <div className="self-stretch gap-2.5 whitespace-nowrap my-auto p-2.5">
            Features
          </div>
          <div className="self-stretch gap-2.5 font-semibold whitespace-nowrap my-auto p-2.5">
            Pricing
          </div>
          <div className="self-stretch gap-2.5 whitespace-nowrap my-auto p-2.5">
            Newsroom
          </div>
          <div className="self-stretch gap-2.5 text-white my-auto p-2.5">
            Contact us
          </div>
        </div>
        <div className="flex min-w-60 items-center gap-[30px]">
          <button className="self-stretch border min-h-10 gap-2.5 text-white whitespace-nowrap w-[182px] my-auto px-2.5 py-[11px] rounded-[50px] border-white border-solid">
            Login
          </button>
          <button className="self-stretch bg-white min-h-10 gap-2.5 text-[rgba(179,68,61,1)] w-[182px] my-auto px-2.5 py-[11px] rounded-[50px]">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
