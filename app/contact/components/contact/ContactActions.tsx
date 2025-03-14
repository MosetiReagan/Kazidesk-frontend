import React from "react";

const ContactActions: React.FC = () => {
  return (
    <div className="flex items-center gap-[27px] mt-[30px]">
      <button
        className="justify-center items-center bg-[#B3443D] self-stretch flex gap-2.5 text-xl text-white font-medium leading-[1.2] my-auto px-[30px] py-5 rounded-[40px] max-md:px-5"
        aria-label="Make a call"
      >
        <img
          src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/662f1211934d459a9d2924a22702c11f5fc987b8701e4e4405a9e7ee7eaac75f?placeholderIfAbsent=true"
          alt="Phone icon"
          className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
        />
        <div className="self-stretch my-auto">Make a call</div>
      </button>
      <button
        className="justify-center items-center bg-[#F1B59E] self-stretch flex min-h-16 gap-2.5 w-16 h-16 my-auto px-5 rounded-[39px]"
        aria-label="Contact via WhatsApp"
      >
        <img
          src="https://cdn.builder.io/api/v1/image/assets/6b9bdd25501f4294a546ad1bc1b50c45/9975c39d586e317c5f1aa4e3aa985399ec1c4956702cb9437e6c03d16d73916b?placeholderIfAbsent=true"
          alt="WhatsApp icon"
          className="aspect-[1] object-contain w-6 self-stretch my-auto"
        />
      </button>
    </div>
  );
};

export default ContactActions;
