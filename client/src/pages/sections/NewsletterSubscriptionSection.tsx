import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export const NewsletterSubscriptionSection = (): JSX.Element => {
  const decorativeImages = [
    {
      src: "/figmaAssets/-.svg",
      alt: "Image",
      className: "mt-[7px] w-[83.82px] h-[61.38px]",
    },
    {
      src: "/figmaAssets/group-19888.png",
      alt: "Group",
      className: "w-[75px] h-[75px] ml-[294.2px]",
    },
    {
      src: "/figmaAssets/group-43-1.png",
      alt: "Group",
      className: "w-[75px] h-[75px] ml-5",
    },
  ];

  return (
    <section className="w-full flex flex-col gap-[54px]">
      <div className="w-full flex flex-col gap-8">
        <div className="ml-0.5 w-full max-w-[548px] flex">
          {decorativeImages.map((image, index) => (
            <img
              key={index}
              className={image.className}
              alt={image.alt}
              src={image.src}
            />
          ))}
        </div>

        <p className="w-full max-w-[550px] [font-family:'Poppins',Helvetica] text-black text-lg leading-[30px] font-normal tracking-[0]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry&#39;s standard dummy text
          ever since the 1500s, when an unknown printer took a galley of type
          and scrambled it to make a type specimen book. It has survived not
          only five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with
          the release of Letraset.....
        </p>
      </div>

      <Card className="w-full max-w-[342px] border-0 shadow-none bg-transparent">
        <CardContent className="p-0 flex gap-5">
          <img
            className="w-28 h-[154px] rounded-[22px] object-cover"
            alt="Rectangle"
            src="/figmaAssets/rectangle-9.png"
          />

          <div className="mt-[38px] flex flex-col gap-1.5">
            <h3 className="[font-family:'Playfair_Display',Helvetica] font-bold text-[#432818] text-[32px] tracking-[0] leading-[normal]">
              Jonny Thomas
            </h3>

            <p className="[font-family:'Poppins',Helvetica] font-normal text-black text-lg tracking-[0] leading-[30px] whitespace-nowrap">
              Germany
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
