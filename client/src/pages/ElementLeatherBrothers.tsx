import React from "react";
import { BestSellingProductsSection } from "./sections/BestSellingProductsSection";
import { BlogHighlightsSection } from "./sections/BlogHighlightsSection";
import { CategoriesSection } from "./sections/CategoriesSection";
import { ContentWrapperSection } from "./sections/ContentWrapperSection";
import { FeaturedProductsSection } from "./sections/FeaturedProductsSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { MainContentSection } from "./sections/MainContentSection";
import { NewsletterSubscriptionSection } from "./sections/NewsletterSubscriptionSection";
import { ProductShowcaseSection } from "./sections/ProductShowcaseSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { VideoSection } from "./sections/VideoSection";

const navigationItems = [
  { label: "HOME", href: "#", active: true },
  { label: "About Us", href: "#about", active: false },
  { label: "Products", href: "#products", active: false },
  { label: "Label & SDS", href: "#labels", active: false },
  { label: "News", href: "#news", active: false },
  { label: "Contact Us", href: "#contact", active: false },
];

const footerPages = [
  "Blogs",
  "Our Stories",
  "Mission / Vision",
  "Company Overview",
  "NEWS",
];

const footerPolicies = ["Privacy Policy", "Terms & Conditions", "FQ'S"];

export const ElementLeatherBrothers = (): JSX.Element => {
  return (
    <div className="bg-[#fffaef] overflow-hidden w-full min-w-[1366px] relative">
      <header className="relative w-full">
        <nav className="relative w-full h-[74px] bg-[#99582a] flex items-center justify-between px-[123px]">
          <div className="flex items-center gap-[329px]">
            <h1 className="[font-family:'Montez',Helvetica] text-white text-[34px] font-normal tracking-[0] leading-[normal]">
              Leather Brothers
            </h1>
            <ul className="flex items-center gap-[40px]">
              {navigationItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className={`[font-family:'Montserrat',Helvetica] text-white text-sm tracking-[0] leading-[normal] ${
                      item.active ? "font-extrabold" : "font-light"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <button className="w-8 h-8">
            <img
              className="w-8 h-8"
              alt="Search"
              src="/figmaAssets/vuesax-linear-search-normal.svg"
            />
          </button>
        </nav>

        <div className="relative w-full">
          <img
            className="w-full h-[640px] object-cover"
            alt="Header image"
            src="/figmaAssets/header-image.png"
          />
          <div className="absolute top-[-22px] left-1/2 -translate-x-1/2 w-[15px] h-[22px] bg-white rounded-[50px_50px_0px_0px]" />
        </div>

        <img
          className="w-full h-20"
          alt="Decorative frame"
          src="/figmaAssets/frame.svg"
        />

        <div className="absolute top-[663px] left-1/2 -translate-x-1/2 w-[74px] h-[104px] flex items-center justify-center bg-[#6f1d1b] rounded-[50px] shadow-[0px_18px_24px_#6f1d1b4c]">
          <img
            className="w-[42px] h-[42px]"
            alt="Scroll down"
            src="/figmaAssets/vuesax-linear-arrow-down.svg"
          />
        </div>
      </header>

      <main className="relative w-full">
        <section className="relative w-full">
          <img
            className="absolute top-[77px] left-0 w-[673px] h-[712px] object-cover z-10"
            alt="About us"
            src="/figmaAssets/about-us-image.svg"
          />
          <MainContentSection />
        </section>

        <section className="relative w-full">
          <div className="absolute top-[750px] left-0 w-full h-[666px] bg-[#432818] rounded-[0px_346px_0px_0px]" />
          <img
            className="absolute top-[973px] left-0 w-[578px] h-[554px] object-cover"
            alt="Product bag"
            src="/figmaAssets/bag-01.png"
          />
          <ContentWrapperSection />
        </section>

        <section className="relative w-full">
          <img
            className="absolute top-[1271px] left-[1168px] w-[198px] h-64 object-cover"
            alt="Product"
            src="/figmaAssets/product-02.png"
          />
          <div className="absolute top-[1755px] left-[1198px] w-[105px] h-[105px] bg-[#ffb703] rounded-[52.5px]" />
          <div className="absolute top-[1945px] left-[70px] w-[105px] h-[105px] bg-[#ffb703] rounded-[52.5px]" />
          <ProductShowcaseSection />
        </section>

        <HeroSection />

        <FeaturedProductsSection />

        <CategoriesSection />

        <section className="relative w-full">
          <img
            className="absolute top-0 left-0 w-full h-[964px]"
            alt="Background"
            src="/figmaAssets/rectangle-2048.svg"
          />
          <VideoSection />
        </section>

        <section className="relative w-full">
          <img
            className="w-full h-20"
            alt="Decorative frame"
            src="/figmaAssets/frame.svg"
          />
          <BestSellingProductsSection />
        </section>

        <section className="relative w-full">
          <img
            className="absolute top-[593px] left-0 w-[673px] h-[712px] object-cover"
            alt="Testimonial"
            src="/figmaAssets/testimonial-image.svg"
          />
          <div className="absolute top-[922px] left-[-180px] w-[568px] h-[568px] rounded-[284px] bg-[linear-gradient(214deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_100%)]" />
          <div className="absolute top-[566px] left-[1186px] w-[360px] h-[360px] rounded-[180px] rotate-180 bg-[linear-gradient(214deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_100%)]" />
          <TestimonialsSection />
        </section>

        <BlogHighlightsSection />

        <section className="relative w-full">
          <img
            className="absolute top-0 left-0 w-[579px] h-[612px] object-cover"
            alt="Footer decoration"
            src="/figmaAssets/footer-image.png"
          />
          <div className="relative w-full bg-[#190d06] pt-[72px] pb-[124px]">
            <div className="max-w-[1120px] mx-auto px-[123px]">
              <div className="grid grid-cols-2 gap-[110px]">
                <div>
                  <h2 className="[font-family:'Montserrat',Helvetica] font-normal text-white text-[64px] tracking-[0] leading-[74px] mb-[42px]">
                    <span className="font-light">
                      Subscribe to our
                      <br />
                    </span>
                    <span className="font-bold">Newsletter</span>
                  </h2>
                  <p className="[font-family:'Montserrat',Helvetica] text-white text-base leading-[30px] font-normal tracking-[0] mb-[42px]">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text ever since the 1500s, when an unknown
                    printer took a galley of type and scrambled it to make a
                    type specimen book.
                  </p>
                  <div className="relative w-[552px] h-[74px]">
                    <div className="absolute inset-0 bg-[#ffffff33] rounded-[22px] backdrop-blur-[3px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(3px)_brightness(100%)]" />
                    <input
                      type="email"
                      placeholder="Input your emaill address in here"
                      className="absolute top-6 left-6 bg-transparent border-none outline-none [font-family:'Montserrat',Helvetica] font-normal text-white text-[15px] tracking-[0] leading-[26px] w-[400px]"
                    />
                    <img
                      className="absolute top-px right-0 w-20 h-[74px]"
                      alt="Submit"
                      src="/figmaAssets/group-29.png"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <NewsletterSubscriptionSection />
        </section>

        <footer className="relative w-full bg-[#190d06]">
          <div className="max-w-[1120px] mx-auto px-[123px] pt-[74px] pb-[80px]">
            <div className="grid grid-cols-4 gap-[116px] mb-[66px]">
              <div>
                <img
                  className="w-[184px] h-[29px] mb-[27px]"
                  alt="Leather Brothers"
                  src="/figmaAssets/leather-brothers.png"
                />
                <p className="[font-family:'Montserrat',Helvetica] text-white text-base leading-[22px] font-normal tracking-[0] mb-[36px]">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s, when an unknown.
                </p>
                <img
                  className="w-[156px] h-6"
                  alt="Social media"
                  src="/figmaAssets/group-54.png"
                />
              </div>

              <div>
                <h3 className="[font-family:'Montserrat',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] mb-[13px]">
                  Pages
                </h3>
                <ul className="[font-family:'Montserrat',Helvetica] font-normal text-white text-sm tracking-[0] leading-9">
                  {footerPages.map((page, index) => (
                    <li key={index}>{page}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="[font-family:'Montserrat',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] mb-[26px]">
                  Policies
                </h3>
                <ul className="[font-family:'Montserrat',Helvetica] font-normal text-white text-sm tracking-[0] leading-9">
                  {footerPolicies.map((policy, index) => (
                    <li key={index}>{policy}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="[font-family:'Montserrat',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] mb-[13px]">
                  CONTACT INFO
                </h3>
                <address className="[font-family:'Montserrat',Helvetica] font-normal text-white text-sm tracking-[0] leading-5 not-italic">
                  Address:
                  <br />
                  202 Helga Springs Rd, Crwford
                  <br />
                  TN 354
                  <br />
                  <br />
                  Email:
                  <br />
                  admin@caribex.com
                  <br />
                  <br />
                  Customer Support
                  <br />
                  +456 888 999
                </address>
              </div>
            </div>

            <img
              className="w-full h-px object-cover mb-[31px]"
              alt="Divider"
              src="/figmaAssets/line-2.svg"
            />

            <p className="text-center [font-family:'Montserrat',Helvetica] font-semibold text-white text-base tracking-[0] leading-[normal]">
              © 2024 Leather Brothers. All rights reserved
            </p>
          </div>
          <FooterSection />
        </footer>
      </main>
    </div>
  );
};
