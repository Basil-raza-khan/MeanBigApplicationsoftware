import React from "react";
import { Button } from "@/components/ui/button";

export const ProductShowcaseSection = (): JSX.Element => {
  return (
    <section className="w-full flex flex-col gap-8">
      <div className="flex flex-col items-start gap-4">
        <h2 className="[font-family:'Playfair_Display',Helvetica] font-normal text-white text-[35px] tracking-[0] leading-[normal]">
          Handcrafted to be one of a kind
        </h2>

        <p className="text-white text-lg leading-[30px] [font-family:'Poppins',Helvetica] font-normal tracking-[0]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry&#39;s standard dummy text
          ever since the 1500s, when an unknown printer took a galley of type
          and scrambled it to make a type specimen book. It has survived not
          only five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged...
        </p>
      </div>

      <Button className="w-fit h-auto px-8 py-5 bg-[#ffb703] hover:bg-[#ffb703]/90 rounded-[11px] shadow-[0px_18px_24px_#6f1d1b33] [font-family:'Montserrat',Helvetica] font-bold text-[#432818] text-base tracking-[0] leading-[normal]">
        FAMILY PACK
      </Button>
    </section>
  );
};
