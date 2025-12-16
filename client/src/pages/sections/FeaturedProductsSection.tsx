import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export const FeaturedProductsSection = (): JSX.Element => {
  return (
    <Card className="w-full h-[412px] overflow-hidden border-0 rounded-none">
      <CardContent className="relative w-full h-full p-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/figmaAssets/category-01.png)" }}
        />
        <div className="relative pt-9 pl-6">
          <div className="flex flex-col gap-1">
            <div className="[font-family:'Montserrat',Helvetica] font-normal text-white text-sm tracking-[0] leading-normal">
              CATEGORIES
            </div>
            <div className="[font-family:'Playfair_Display',Helvetica] font-extrabold text-white text-3xl tracking-[0] leading-normal">
              Wallets
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
