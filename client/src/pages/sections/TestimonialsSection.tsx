import { PlayIcon } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="w-full flex flex-col gap-8 py-8">
      <div className="flex flex-col items-center gap-4">
        <h2 className="[font-family:'Playfair_Display',Helvetica] font-normal text-[#432818] text-[54px] tracking-[0] leading-[normal]">
          Video
        </h2>

        <p className="max-w-[1120px] [font-family:'Poppins',Helvetica] font-normal text-black text-lg text-center tracking-[0] leading-[30px]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry&#39;s standard dummy text
          ever since the 1500s....
        </p>
      </div>

      <div className="relative w-full max-w-[1120px] mx-auto">
        <img
          className="w-full h-auto"
          alt="Video thumbnail"
          src="/figmaAssets/group-19878.png"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/90 hover:bg-white hover:scale-110 transition-all"
        >
          <PlayIcon className="w-8 h-8 text-[#432818] fill-[#432818]" />
        </Button>
      </div>
    </section>
  );
};
