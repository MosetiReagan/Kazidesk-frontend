import React from "react";
import { Button } from "@/components/ui/Button";

export function CallToAction() {
  return (
    <section className="bg-[#4F1919] w-full overflow-hidden text-[rgba(179,68,61,1)] font-normal pt-[85px] px-16 max-md:max-w-full max-md:px-5">
      <div className="bg-white flex flex-col items-center pt-[124px] pb-[69px] px-20 rounded-[0px_0px_462px_462px] max-md:max-w-full max-md:pt-[100px] max-md:px-5">
        <div className="flex w-[846px] max-w-full flex-col items-stretch ml-[21px]">
          <div className="self-center flex w-[486px] max-w-full flex-col items-stretch">
            <h2 className="self-stretch w-full gap-2.5 text-[64px] text-center leading-[77px] p-2.5 max-md:max-w-full max-md:text-[40px] max-md:leading-[53px]">
              2 thousand users,
              <br />
              <span style={{ color: "rgba(79,25,25,1)" }}>plus you.</span>
            </h2>
            <p className="self-stretch w-full gap-2.5 text-2xl font-medium leading-[1.2] mt-6 p-2.5 max-md:max-w-full">
              It only takes few seconds to get started.
            </p>
            <div className="self-center flex items-center gap-6 text-base text-[rgba(241,181,158,1)] text-center mt-6">
              <Button variant="red">Get Started - For Free</Button>
              <Button variant="dark">Request a Demo</Button>
            </div>
          </div>
          <img
            src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/19b606632a64d1b6350109886c7bddca04130552cfc178f50198539588cf1c94?placeholderIfAbsent=true"
            alt="Users Illustration"
            className="aspect-[2.3] object-contain w-full mt-[59px] max-md:max-w-full max-md:mt-10"
          />
        </div>
      </div>
    </section>
  );
}
