import React from "react";

export const ContentWrapperSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start gap-4 w-full max-w-[554px] mx-auto px-4">
      <h2 className="[font-family:'Playfair_Display',Helvetica] text-[#432818] text-[35px] font-normal tracking-[0] leading-normal">
        Leather Brothers designs, owns and operates all steps in the creation of
        our extensive variety of handcrafted leather goods, including :
      </h2>

      <p className="text-black text-lg leading-[30px] [font-family:'Poppins',Helvetica] font-normal tracking-[0]">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry&#39;s standard dummy text
        ever since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book. It has survived not only five
        centuries, but also the leap into electronic typesetting, remaining
        essentially unchanged..
      </p>
    </section>
  );
};
