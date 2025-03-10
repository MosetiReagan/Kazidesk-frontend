import React from "react";
import FeaturesSection from "@/components/features/FeaturesSection";

const Index: React.FC = () => {
  return (
    <main className="min-h-screen bg-white">
      <header className="bg-white py-6 px-8 border-b border-gray-100">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold text-[#B3443D]">
            Business Solutions
          </h1>
        </div>
      </header>

      <FeaturesSection />

      <footer className="bg-gray-50 py-8 px-8 border-t border-gray-100">
        <div className="container mx-auto text-center text-gray-600">
          <p>© 2023 Business Solutions. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
