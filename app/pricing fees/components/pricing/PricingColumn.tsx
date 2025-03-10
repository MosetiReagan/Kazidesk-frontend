
import React from "react";

interface PricingColumnProps {
  title: string;
  maxEmployees: string;
  storage: string;
  borderColor: string;
  isHighlighted?: boolean;
}

const PricingColumn: React.FC<PricingColumnProps> = ({
  title,
  maxEmployees,
  storage,
  borderColor,
  isHighlighted = false,
}) => {
  return (
    <div className="w-3/12 ml-5 first:ml-0 max-md:w-full max-md:ml-0">
      <div
        className={`flex w-full flex-col items-center text-xl font-semibold leading-[1.2] mx-auto pt-[27px] pb-[118px] px-[62px] rounded-[45px] border-t-[10px] max-md:mt-2.5 max-md:pb-[100px] max-md:px-5 ${
          isHighlighted
            ? "bg-[rgba(241,181,158,1)] text-black"
            : "bg-[rgba(20,20,20,1)] text-white"
        }`}
        style={{ borderColor }}
      >
        <div
          className={`self-stretch gap-2.5 text-[32px] whitespace-nowrap p-2.5 ${
            isHighlighted
              ? "text-[rgba(79,25,25,1)]"
              : "text-[rgba(179,68,61,1)]"
          }`}
        >
          {title}
        </div>
        {/* Empty div to align with "Max Active Employees" in FeaturesList */}
        <div className="self-stretch gap-2.5 whitespace-nowrap h-[60px]"></div>
        <div className="self-stretch gap-2.5 whitespace-nowrap p-2.5">
          {maxEmployees}
        </div>
        <div className="self-stretch gap-2.5 mt-5 p-2.5">{storage}</div>
        <img
          src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/e4b6e3885b07ea1bcc8d637d2ce3825c75bb4e55ab83d8c7fe919ac0b79f0330?placeholderIfAbsent=true"
          className="aspect-[0.03] object-contain w-[60px] mt-3 max-md:hidden"
          alt="Divider"
        />
      </div>
    </div>
  );
};

export default PricingColumn;
