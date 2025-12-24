// components/sections/VideoSection.tsx

"use client"

import React from "react"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer } from "@/lib/animations"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const bestSellingProducts = [
  {
    title: "Luxury Bag",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
    imageUrl: "/assets/product-01.png",
  },
  {
    title: "Luxury Bag",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
    imageUrl: "/assets/product-02.png",
  },
  {
    title: "Luxury Bag",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
    imageUrl: "/assets/product-03.png",
  },
  {
    title: "Luxury Bag",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
    imageUrl: "/assets/product-04.png",
  },
  {
    title: "Luxury Bag",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
    imageUrl: "/assets/product-01.png",
  },
  {
    title: "Luxury Bag",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
    imageUrl: "/assets/product-02.png",
  },
  // Add more products if needed
]

export function VideoSection() {
  return (
    <section className="relative bg-brand-cream overflow-hidden py-24">
      {/* Top part: Video thumbnail + text */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16 md:py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center space-y-6"
        >
          <motion.h2
            variants={fadeInUp}
            className="font-playfair text-brand-brown-dark text-4xl md:text-5xl lg:text-6xl"
          >
            Video
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="font-montserrat text-gray-600 text-base md:text-lg max-w-4xl mx-auto"
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...
          </motion.p>

          {/* Video thumbnail with play button */}
          <motion.div variants={fadeInUp} className="relative mt-12">
            <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
              <video
                src="/assets/videosection.mp4"
                autoPlay
                loop
                muted
                className="object-cover w-full aspect-video"
              />

              {/* Play button overlay - optional, since it's autoplay */}
              {/* <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-white rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform">
                  <svg
                    className="w-10 h-10 md:w-14 md:h-14 text-brand-brown-dark ml-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div> */}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom brown background */}
      <div className="relative -mt-16 md:-mt-24">
        <Image
          src="/assets/bg.svg"
          alt="Background"
          fill
          className="object-cover"
        />

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-24 md:py-32">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center space-y-8"
          >
            <motion.h2
              variants={fadeInUp}
              className="font-playfair text-white text-4xl md:text-5xl lg:text-6xl"
            >
              Best Selling Product
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="font-montserrat text-gray-200 text-base md:text-lg max-w-4xl mx-auto"
            >
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...
            </motion.p>

            {/* ShadCN Carousel */}
            <motion.div variants={fadeInUp} className="mt-12">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full max-w-5xl mx-auto"
              >
                <CarouselContent className="-ml-4">
                  {bestSellingProducts.map((product, index) => (
                    <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                      <div className="bg-brand-cream/95 rounded-3xl p-8 shadow-2xl text-center space-y-6 h-full flex flex-col">
                        <div className="flex-1 flex items-center justify-center">
                          <div className="relative w-full max-w-xs aspect-square">
                            <Image
                              src={product.imageUrl}
                              alt={product.title}
                              fill
                              className="object-contain drop-shadow-2xl"
                              priority={index < 3}
                            />
                          </div>
                        </div>
                        <div>
                          <h3 className="font-playfair text-brand-brown-dark text-2xl">
                            {product.title}
                          </h3>
                          <p className="font-montserrat text-gray-700 text-sm mt-3">
                            {product.description}
                          </p>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                {/* Custom yellow arrow buttons */}
                <CarouselPrevious className="left-[-60px] w-14 h-14 bg-yellow-500 text-brand-brown-dark border-none shadow-xl hover:bg-yellow-600 hover:scale-110">
                  ←
                </CarouselPrevious>
                <CarouselNext className="right-[-60px] w-14 h-14 bg-yellow-500 text-brand-brown-dark border-none shadow-xl hover:bg-yellow-600 hover:scale-110">
                  →
                </CarouselNext>
              </Carousel>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}