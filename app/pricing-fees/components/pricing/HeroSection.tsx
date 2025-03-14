import React from "react";

const HeroSection: React.FC = () => {
  return (
    <div className="flex w-full max-w-[1266px] items-stretch gap-5 flex-wrap justify-between ml-[13px] mt-[110px] max-md:max-w-full max-md:mt-10">
      <h1 className="text-white text-[64px] font-normal leading-[1.2] my-auto max-md:text-[40px]">
        What you Get
      </h1>
      <div className="text-2xl text-white font-medium leading-8 max-md:max-w-full">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/d49f8c4c8cd115b3b709933ea28dcf8e710e8d11df06b1d4e0b0e777e9715490?placeholderIfAbsent=true"
          className="aspect-[0.98] object-contain w-full rounded-[10px] max-md:max-w-full"
          alt="Pricing illustration"
        />
        <p className="mr-[30px] mt-[31px] max-md:mr-2.5">
          Master your workday with simple, stress-free pricing
        </p>
      </div>
    </div>
  );
};

export default HeroSection;
