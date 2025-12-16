import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export const VideoSection = (): JSX.Element => {
  return (
    <Card className="relative w-full h-auto rounded-[22px] overflow-hidden border-0">
      <img
        className="w-full h-full object-cover"
        alt="Category"
        src="/figmaAssets/category-03.png"
      />

      <CardContent className="absolute top-9 left-6 p-0">
        <div className="flex flex-col items-start gap-1">
          <div className="[font-family:'Montserrat',Helvetica] font-normal text-white text-sm tracking-[0] leading-[normal] whitespace-nowrap">
            CATEGORIES
          </div>

          <h2 className="[font-family:'Playfair_Display',Helvetica] font-extrabold text-white text-3xl tracking-[0] leading-[normal]">
            Backpacks
          </h2>
        </div>
      </CardContent>
    </Card>
  );
};
