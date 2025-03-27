import React from "react";

import HeroSection from "./HeroSection";
import PricingSection from "./PricingSection";
import AppHeader from "@/components/shared/AppHeader";

const PricingFees: React.FC = () => {
  return (
    <div className="bg-[rgba(79,25,25,1)] flex flex-col overflow-hidden items-center pt-[42px]">
    <AppHeader/>
      <HeroSection />
      <PricingSection />
    </div>
  );
};

export default PricingFees;
