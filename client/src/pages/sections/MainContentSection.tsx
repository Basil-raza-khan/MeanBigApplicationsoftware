import React from "react";

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="w-full flex flex-col gap-5">
      <h1 className="w-full [font-family:'Playfair_Display',Helvetica] font-normal text-6xl tracking-[0] leading-[normal]">
        <span className="text-white">Shop the Best Selection of </span>
        <span className="font-extrabold text-[#ffb703]">Leather Bags</span>
      </h1>

      <p className="w-full [font-family:'Montserrat',Helvetica] font-normal text-white text-[15px] tracking-[0] leading-[26px]">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry&#39;s standard dummy text
        ever since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book...
      </p>
    </section>
  );
};
