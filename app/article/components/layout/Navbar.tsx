import React from "react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface NavItemProps {
  children: React.ReactNode;
  active?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ children, active = false }) => {
  return (
    <div
      className={cn(
        "self-stretch gap-2.5 whitespace-nowrap my-auto p-2.5",
        active && "font-semibold",
      )}
    >
      {children}
    </div>
  );
};

export const Navbar: React.FC = () => {
  return (
    <div className="justify-between items-center self-stretch bg-[#4F1919] flex w-full gap-[40px_100px] font-normal flex-wrap px-[22px] py-[15px] rounded-[35px] max-md:max-w-full max-md:px-5">
      <Logo className="self-stretch flex items-stretch gap-2 text-xl text-white whitespace-nowrap text-center leading-[1.1] w-[119px] my-auto" />

      <div className="self-stretch flex min-w-60 gap-[40px_74px] text-base leading-[1.2] flex-wrap my-auto max-md:max-w-full">
        <nav className="flex min-w-60 items-center gap-6 text-white flex-wrap max-md:max-w-full">
          <NavItem>Home</NavItem>
          <NavItem>Features</NavItem>
          <NavItem>Pricing</NavItem>
          <NavItem active>Newsroom</NavItem>
          <NavItem>Contact us</NavItem>
        </nav>

        <div className="flex min-w-60 items-center gap-[30px]">
          <Button variant="outline" className="min-h-10 w-[182px]">
            Login
          </Button>
          <Button variant="primary" className="min-h-10 w-[182px]">
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
