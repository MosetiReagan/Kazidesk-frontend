import React from "react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import BusinessControl from "./BusinessControl";
import SpendingControl from "./SpendingControl";
import ManagementSection from "./ManagementSection";
import PaymentSection from "./PaymentSection";
import DeviceSection from "./DeviceSection";
import Footer from "./Footer";

const Features: React.FC = () => {
  return (
    <div className="features-page">
      <div className="bg-[#4F1919] flex w-full flex-col overflow-hidden items-center pt-[39px] pb-[92px] px-[70px] max-md:max-w-full max-md:px-5">
        <Header />
        <HeroSection />
      </div>
      <BusinessControl />
      <SpendingControl />
      <ManagementSection />
      <PaymentSection />
      <DeviceSection />
      <Footer />
    </div>
  );
};

export default Features;
