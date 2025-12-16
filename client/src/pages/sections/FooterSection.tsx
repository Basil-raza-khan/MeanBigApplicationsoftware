import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const articles = [
  {
    number: "01",
    title: "The Bags Connections...",
    description:
      "Trade shows are one of the most expensive industries in the world. Our experience and knowledge allow us to cut costs by reducing over charges from convention centers and both factories. We offer affordable solutions.",
  },
  {
    number: "02",
    title: "The Bags Connections...",
    description:
      "Trade shows are one of the most expensive industries in the world. Our experience and knowledge allow us to cut costs by reducing over charges from convention centers and both factories. We offer affordable solutions.",
  },
  {
    number: "03",
    title: "The Bags Connections...",
    description:
      "Trade shows are one of the most expensive industries in the world. Our experience and knowledge allow us to cut costs by reducing over charges from convention centers and both factories. We offer affordable solutions.",
  },
];

export const FooterSection = (): JSX.Element => {
  return (
    <section className="w-full flex flex-col gap-8 py-8">
      <header className="flex flex-col items-center gap-4">
        <h2 className="[font-family:'Playfair_Display',Helvetica] font-normal text-[#6f1d1b] text-[54px] tracking-[0] leading-[normal]">
          Articles / Blogs
        </h2>

        <p className="max-w-[1120px] [font-family:'Poppins',Helvetica] font-normal text-black text-lg text-center tracking-[0] leading-[30px]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry&#39;s standard dummy text
          ever since the 1500s....
        </p>
      </header>

      <div className="w-full max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {articles.map((article, index) => (
          <Card
            key={index}
            className="bg-[#fff0cc] rounded-[22px] border border-solid border-[#ffe6a7] h-auto"
          >
            <CardContent className="pt-[46px] px-[27px] pb-[46px] flex flex-col gap-9">
              <div className="flex flex-col gap-9">
                <div className="text-[#4328184c] text-[94px] tracking-[0] leading-[74px] [font-family:'Montserrat',Helvetica] font-extrabold">
                  {article.number}
                </div>

                <div className="flex flex-col gap-3.5">
                  <h3 className="[font-family:'Montserrat',Helvetica] font-bold text-[#432818] text-2xl tracking-[0] leading-[30px]">
                    {article.title}
                  </h3>

                  <p className="[font-family:'Montserrat',Helvetica] font-normal text-black text-base tracking-[0] leading-[26px]">
                    {article.description}
                  </p>
                </div>
              </div>

              <div className="text-[#6f1d1b] text-base tracking-[4.80px] leading-[normal] [font-family:'Montserrat',Helvetica] font-extrabold cursor-pointer hover:opacity-80 transition-opacity">
                READ MORE
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
