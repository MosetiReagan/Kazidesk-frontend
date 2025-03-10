import React from "react";
import Logo from "@/components/ui/Logo";

const Footer: React.FC = () => {
  return (
    <div className="bg-[#4F1919] flex min-h-[791px] w-full flex-col overflow-hidden px-16 py-11 max-md:max-w-full max-md:px-5">
      <div className="flex min-h-[43px] gap-2.5 py-2.5 max-md:max-w-full" />
      <div className="flex w-[1254px] max-w-full flex-col items-stretch justify-center mt-[95px] max-md:mt-10">
        <div className="self-center flex items-center text-white flex-wrap max-md:max-w-full">
          <div className="self-stretch min-w-60 font-normal w-[361px] my-auto">
            <div className="flex w-[167px] max-w-full flex-col text-[40px] whitespace-nowrap text-center leading-[1.1]">
              <div className="w-full max-w-[211px]">
                <div className="flex gap-3">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/14b49cabf1a6c1f1b3e7928f5bbfad5b95f9ea32793ec22cda17152d96958520?placeholderIfAbsent=true"
                    className="aspect-[1] object-contain w-10 shrink-0"
                    alt="Kazidesk Logo"
                  />
                  <div>Kazidesk</div>
                </div>
              </div>
            </div>
            <div className="self-stretch flex-1 shrink basis-[0%] w-full gap-2.5 text-xl leading-6 p-2.5">
              At KaziDesk, we don't just organize tasks—we unlock productivity.
              With simplicity, collaboration, and efficiency at our core, we
              deliver a workspace solution that streamlines workflows, connects
              teams, and paves the way for a smoother, smarter workday for
              everyone
            </div>
          </div>
          <div className="self-stretch flex min-w-60 gap-[40px_95px] text-base leading-[1.2] flex-wrap my-auto max-md:max-w-full">
            <div className="w-[193px]">
              <div className="max-w-full w-[193px] whitespace-nowrap">
                <div>
                  <div className="font-semibold">Company</div>
                  <div className="w-full font-normal mt-[31px]">
                    <div>about</div>
                    <div className="mt-2.5">products</div>
                    <div className="mt-2.5">services</div>
                    <div className="mt-2.5">projects</div>
                    <div className="mt-2.5">newsroom</div>
                  </div>
                </div>
              </div>
              <div className="max-w-full w-[193px] mt-[55px] max-md:mt-10">
                <div>
                  <div className="font-semibold">Services</div>
                  <div className="w-full font-normal mt-[31px]">
                    <div>our services </div>
                    <div className="mt-2.5">projects</div>
                    <div className="mt-2.5">consultation</div>
                    <div className="mt-2.5">request a service</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-[193px]">
              <div className="max-w-full w-[193px]">
                <div>
                  <div className="font-semibold">legal & compliance</div>
                  <div className="w-full font-normal mt-[31px]">
                    <div>privacy policy</div>
                    <div className="mt-2.5">terms & conditions</div>
                    <div className="mt-2.5">cookies policy</div>
                    <div className="mt-2.5">certifications</div>
                  </div>
                </div>
              </div>
              <div className="max-w-full w-[193px] mt-[55px] max-md:mt-10">
                <div>
                  <div className="font-semibold">Resources & Insights</div>
                  <div className="flex w-full flex-col items-stretch font-normal mt-[31px]">
                    <div>Investors </div>
                    <div className="text-center mt-2.5">
                      partnership opportunities
                    </div>
                    <div className="mt-2.5">request a quote</div>
                    <div className="mt-2.5">projects</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full items-center gap-[40px_62px] flex-wrap mt-[125px] max-md:max-w-full max-md:mt-10">
          <div className="self-stretch gap-2.5 text-xl text-white font-medium text-center leading-[1.2] my-auto p-2.5">
            Privacy Policy
          </div>
          <div className="self-stretch gap-2.5 text-xl text-white font-medium text-center leading-[1.2] my-auto p-2.5">
            Terms & Conditions
          </div>
          <div className="self-stretch min-w-60 gap-2.5 text-xl text-white font-medium text-center leading-[1.2] my-auto p-2.5">
            © 2025 KaziDesk, Inc. All rights reserved.
          </div>
          <div className="self-stretch flex items-center gap-[15px] my-auto">
            <img
              src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/129a4d6ab1b16a966cf94da1230dc0aca7dafb02ea531a33500e8c5da0aa3c4e?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
              alt="Social Media Icon"
            />
            <div className="self-stretch flex w-[18px] shrink-0 h-[18px] my-auto" />
            <img
              src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/dd2cb0f567847daa5183c10941054a302f01c8abd8f2c2cdf99285d85426d3e7?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
              alt="Social Media Icon"
            />
            <img
              src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/396af78155833ffae05c9265f4ecb9c350bc8fe37abc19794e10e4f7616ac288?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
              alt="Social Media Icon"
            />
            <img
              src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/97703e9ca46441f603c9df9faae04e63f5726fe984fb020611e06079db3e93b7?placeholderIfAbsent=true"
              className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
              alt="Social Media Icon"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
