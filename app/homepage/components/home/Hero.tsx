import React from "react";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";

export function Hero() {
  return (
    <section className="flex flex-col relative min-h-[1024px] w-full items-stretch pl-[58px] pr-3.5 py-[49px] max-md:max-w-full max-md:pl-5">
      <img
        src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/0b462b5b33081b955bad978f343ffe7e5c5835bbc1692136cdbbf6566a9fa02f?placeholderIfAbsent=true"
        alt="Hero Background"
        className="absolute h-full w-full object-cover inset-0"
      />
      <div className="relative z-10">
        <Header />
      </div>
      <div className="relative mt-4 max-md:max-w-full">
        <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
          <div className="w-[41%] max-md:w-full max-md:ml-0">
            <div className="relative flex mr-[-86px] w-full flex-col self-stretch items-stretch font-normal my-auto max-md:max-w-full max-md:mt-10">
              <div className="flex items-stretch gap-[19px] text-[15px] text-[#4F1919] leading-[1.2]">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/9c369e5bdf1a88c95c7aa60cc1f42958c53d2ad3d355f8c82c197384dffe92b2?placeholderIfAbsent=true"
                  alt="Decorative Line"
                  className="aspect-[41.67] object-contain w-[82px] fill-[#B3443D] stroke-[2px] stroke-[#B3443D] shrink-0 my-auto"
                />
                <div>Achieve more</div>
              </div>
              <div className="flex w-full flex-col items-stretch mt-[23px] pl-[27px] max-md:max-w-full max-md:pl-5">
                <h1 className="text-[#4F1919] text-[64px] leading-[77px] max-md:max-w-full max-md:text-[40px] max-md:leading-[53px]">
                  <span
                    style={{
                      fontFamily:
                        "Gochi Hand, -apple-system, Roboto, Helvetica, sans-serif",
                      color: "rgba(179,68,61,1)",
                    }}
                  >
                    HR
                  </span>
                  <span
                    style={{
                      fontFamily:
                        "Gochi Hand, -apple-system, Roboto, Helvetica, sans-serif",
                    }}
                  >
                    ,
                  </span>
                  <span
                    style={{
                      fontFamily:
                        "Gochi Hand, -apple-system, Roboto, Helvetica, sans-serif",
                      color: "rgba(179,68,61,1)",
                    }}
                  >
                    {" "}
                    CRM
                  </span>
                  <span
                    style={{
                      fontFamily:
                        "Gochi Hand, -apple-system, Roboto, Helvetica, sans-serif",
                    }}
                  >
                    , and{" "}
                  </span>
                  <span
                    style={{
                      fontFamily:
                        "Gochi Hand, -apple-system, Roboto, Helvetica, sans-serif",
                      color: "rgba(179,68,61,1)",
                    }}
                  >
                    Project Management
                  </span>
                  <span
                    style={{
                      fontFamily:
                        "Gochi Hand, -apple-system, Roboto, Helvetica, sans-serif",
                    }}
                  >
                    {" "}
                    System
                  </span>
                </h1>
                <p className="text-[#4F1919] text-lg leading-7 mr-[57px] mt-[47px] max-md:max-w-full max-md:mr-2.5 max-md:mt-10">
                  The All-in-One Solution for Seamless Management and Unmatched
                  Efficiency.
                </p>
                <div className="flex items-center gap-6 text-base text-center mt-[60px] max-md:mt-10">
                  <Button
                    variant="primary"
                    className="shadow-[0px_-2px_10px_0px_rgba(0,0,0,0.25)_inset,2px_2px_15px_0px_rgba(0,0,0,0.25)]"
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="secondary"
                    className="shadow-[0px_-2px_10px_0px_rgba(0,0,0,0.25)_inset,2px_2px_15px_0px_rgba(0,0,0,0.25)]"
                  >
                    Request Demo
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="w-[59%] ml-5 max-md:w-full max-md:ml-0">
            <img
              src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/fbdf25fa6e0c64fd9cb2abccf6a0f1fcd723d6e5ff5f3b6eb73495b7e34abe26?placeholderIfAbsent=true"
              alt="Hero Image"
              className="aspect-[1.11] object-contain w-full grow max-md:max-w-full"
            />
          </div>
        </div>
      </div>
      <div className="relative text-[#B3443D] text-base font-normal leading-[1.2] ml-[66px] mt-[42px] max-md:ml-2.5 max-md:mt-10">
        ↓ Explore our Service
      </div>
    </section>
  );
}
