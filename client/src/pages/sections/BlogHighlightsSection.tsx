import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  {
    image: "/figmaAssets/product-01.png",
    title: "Luxury Bag",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
  },
  {
    image: "/figmaAssets/product-02.png",
    title: "Luxury Bag",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
  },
  {
    image: "/figmaAssets/product-03.png",
    title: "Luxury Bag",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
  },
  {
    image: "/figmaAssets/product-04.png",
    title: "Luxury Bag",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
  },
];

export const BlogHighlightsSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-12">
      <div className="flex flex-col items-center gap-16 px-4">
        <div className="flex flex-col items-center gap-4 max-w-[1124px] w-full">
          <h2 className="[font-family:'Playfair_Display',Helvetica] font-normal text-white text-[54px] tracking-[0] leading-[normal] text-center">
            Best Selling Product
          </h2>

          <p className="text-white text-lg text-center leading-[30px] [font-family:'Poppins',Helvetica] font-normal tracking-[0] max-w-[1120px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&#39;s standard dummy
            text ever since the 1500s....
          </p>
        </div>

        <div className="relative w-full max-w-[1120px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product, index) => (
              <Card
                key={index}
                className="bg-[#fff0cc] rounded-[22px] border border-solid border-[#ffe6a7] overflow-hidden"
              >
                <CardContent className="p-5 flex flex-col gap-8">
                  <div className="flex justify-center">
                    <img
                      className="w-[205px] h-[150px] object-cover"
                      alt="Product"
                      src={product.image}
                    />
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <h3 className="[font-family:'Playfair_Display',Helvetica] font-medium text-[#432818] text-2xl tracking-[0] leading-[normal]">
                      {product.title}
                    </h3>

                    <p className="text-black text-sm text-center leading-[22px] [font-family:'Poppins',Helvetica] font-normal tracking-[0]">
                      {product.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <img
            className="absolute top-[127px] -right-6 w-[130px] h-[130px] hidden lg:block"
            alt="Group"
            src="/figmaAssets/group-43.png"
          />

          <img
            className="absolute top-[127px] -left-6 w-[130px] h-[130px] hidden lg:block"
            alt="Group"
            src="/figmaAssets/group-19883.png"
          />
        </div>
      </div>
    </section>
  );
};
