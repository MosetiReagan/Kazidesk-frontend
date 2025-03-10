import React from "react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import PricingSection from "./PricingSection";

const PricingFees: React.FC = () => {
  return (
    <div className="bg-[rgba(79,25,25,1)] flex flex-col overflow-hidden items-center pt-[42px]">
      <Header />
      <HeroSection />
      <PricingSection />
    </div>
  );
};

export default PricingFees;
