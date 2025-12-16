import React from "react";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="w-full flex flex-col items-center gap-4 py-8">
      <h2 className="[font-family:'Playfair_Display',Helvetica] font-normal text-[#432818] text-[54px] tracking-[0] leading-[normal]">
        Our Categories
      </h2>

      <p className="max-w-[1120px] [font-family:'Poppins',Helvetica] font-normal text-black text-lg text-center tracking-[0] leading-[30px]">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry&#39;s standard dummy text
        ever since the 1500s....
      </p>
    </section>
  );
};
