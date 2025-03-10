import React from "react";
import FeatureCard from "./FeatureCard";

const FeaturesSection: React.FC = () => {
  const featureText = "Total control of your Business";
  const featureDescription =
    "Freeze, unfreeze both your physical and virtual cards anytime. Your transactions are safe and under your control.";

  return (
    <section className="bg-white flex flex-col overflow-hidden px-20 py-[70px] max-md:px-5">
      {/* Top standalone feature card */}
      <FeatureCard
        imageSrc="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/1e21aa5294582c00264baeecda9d7682c51ad2196b2945191f45a577bec1524d?placeholderIfAbsent=true"
        title={featureText}
        description={featureDescription}
      />

      {/* Main content section with heading and feature cards */}
      <div className="self-center flex w-full max-w-[1234px] flex-col max-md:max-w-full">
        <div className="w-[962px] max-w-full">
          <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
            {/* Left column with feature card */}
            <div className="w-[33%] max-md:w-full max-md:ml-0">
              <div className="bg-[rgba(179,68,61,0.11)] grow w-full mt-[123px] p-2.5 rounded-[20px] max-md:mt-10">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/4ca64759f482ed59c53501f6ed0d2afeef7453cb29a40bc51508b8b78795918a?placeholderIfAbsent=true"
                  alt="Feature illustration"
                  className="aspect-[1.36] object-contain w-[318px] max-w-full rounded-[15px]"
                />
                <div className="w-full max-w-[305px] mt-2.5 py-[21px]">
                  <h3 className="self-stretch gap-2.5 text-xl text-[#B3443D] font-semibold p-2.5">
                    {featureText}
                  </h3>
                  <p className="self-stretch flex-1 shrink basis-[0%] w-full gap-2.5 text-base text-[#4F1919] font-normal leading-6 p-2.5">
                    {featureDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* Right column with heading and CTA */}
            <div className="w-[67%] ml-5 max-md:w-full max-md:ml-0">
              <div className="flex w-full flex-col items-stretch font-normal text-center justify-center max-md:max-w-full">
                <h2 className="text-[#4f1919] text-[64px] leading-[1.2] max-md:max-w-full max-md:text-[40px]">
                  Uniquely for{" "}
                  <span className="text-[rgba(179,68,61,1)]">
                    Your Business
                  </span>
                </h2>
                <button className="self-center shadow-[0px_-2px_10px_0px_rgba(0,0,0,0.25)_inset,2px_2px_15px_0px_rgba(0,0,0,0.25)] bg-[#B3443D] min-h-12 w-[198px] max-w-full gap-2.5 text-base text-[#F1B59E] mt-[46px] px-2.5 py-[15px] rounded-[35px] max-md:mt-10">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom feature cards */}
        <FeatureCard
          imageSrc="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/1e21aa5294582c00264baeecda9d7682c51ad2196b2945191f45a577bec1524d?placeholderIfAbsent=true"
          title={featureText}
          description={featureDescription}
        />
      </div>

      {/* Final feature card */}
      <FeatureCard
        imageSrc="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/4ca64759f482ed59c53501f6ed0d2afeef7453cb29a40bc51508b8b78795918a?placeholderIfAbsent=true"
        title={featureText}
        description={featureDescription}
      />
    </section>
  );
};

export default FeaturesSection;
