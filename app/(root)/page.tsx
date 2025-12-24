"use client"

import { HeroSection } from "@/components/sections/HeroSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { CategoriesSection } from "@/components/sections/CategoriesSection"
import { ProductsSection } from "@/components/sections/ProductsSection"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { NewsletterSection } from "@/components/sections/NewsletterSection"
import { HandCraftedSection } from "@/components/sections/HandCraftedSection"
import { VideoSection } from "@/components/sections/VideoSection"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <HandCraftedSection />
      <ProductsSection />
      <CategoriesSection />
      <VideoSection />
      <TestimonialsSection />
      {/* <NewsletterSection /> */}
    </>
  )
}
