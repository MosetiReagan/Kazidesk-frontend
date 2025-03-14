
import React from "react";
import Header from "../components/layout/Header";
import Hero from "../components/pricing/Hero";
import PricingPlans from "../components/pricing/PricingPlans";
import Footer from "../components/layout/Footer";

const Index: React.FC = () => {
  return (
    <div className="min-h-screen w-full">
      <div className="bg-[#4F1919] flex w-full flex-col overflow-hidden items-center pt-[42px] max-md:max-w-full">
        <Header />
        <Hero />
        <PricingPlans />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
