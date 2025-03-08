export const SupportSection = () => {
  return (
    <div className="flex flex-col relative min-h-[898px] w-full text-xl text-[#F1B59E] font-semibold whitespace-nowrap text-center leading-[1.2] pt-[819px] pb-[25px] px-[70px] rounded-[30px] max-md:max-w-full max-md:mt-10 max-md:pt-[100px] max-md:px-5">
      <img
        src="https://cdn.builder.io/api/v1/image/assets/efb93a45c5944fcdab4c3bbaabfb7cfc/de66ac1c74f0da57616d4aa6d6135cceddd78ba0dbce64014b87f19142c7e81f?placeholderIfAbsent=true"
        alt="Background decoration"
        className="absolute h-full w-full object-cover inset-0 rounded-[30px]"
      />
      <button className="relative justify-center items-center bg-[#4F1919] flex gap-2 px-[35px] py-[15px] rounded-[30px] border-[3px] border-solid border-[#B3443D] max-md:px-5 hover:bg-[#3a1313] transition-colors duration-200">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/efb93a45c5944fcdab4c3bbaabfb7cfc/8a480d539f4621d397db65813ad4f9795638595a4380538e3e59d76991c53506?placeholderIfAbsent=true"
          alt="Support icon"
          className="aspect-[1] object-contain w-6 self-stretch shrink-0 my-auto"
        />
        <span className="self-stretch my-auto">Support</span>
      </button>
    </div>
  );
};
