"use client"

import React from "react"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HandCraftedSection() {
  return (
    <section className="relative h-100" style={{ backgroundImage: "url('/assets/curve.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-24 md:py-32 lg:py-40">
        {/* Text content - centered on mobile, left-aligned on desktop */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative z-10 max-w-3xl mx-auto lg:mx-0 lg:max-w-2xl lg:ml-auto space-y-8 text-white text-center lg:text-left"
        >
          <motion.h2
            variants={fadeInUp}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl leading-tight"
          >
            Handcrafted to be one of a kind
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="font-montserrat text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed"
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
            when an unknown printer took a galley of type and scrambled it to make a type 
            specimen book. It has survived not only five centuries, but also the leap into 
            electronic typesetting, remaining essentially unchanged...
          </motion.p>

          <motion.div variants={fadeInUp} className="pt-6">
            <Button
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-brand-brown-dark font-semibold rounded-full px-8 py-6 text-lg"
            >
              FAMILY PACK
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Large bag - extreme left on desktop, centered on mobile */}
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="absolute left-0 top-80 hidden lg:block w-[35vw] max-w-4xl h-[150%] pointer-events-none"
      >
        <Image
          src="/assets/bag.svg" // High-quality PNG with transparent background
          alt="Handcrafted leather bag - large"
          width={1400}
          height={1000}
          className="object-contain object-bottom drop-shadow-2xl"
          priority
        />
      </motion.div>

      {/* Small bag - extreme right bottom on desktop */}
      <motion.div
        variants={slideInRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="absolute right-0 top-2/3 bottom-0 hidden lg:block w-[15vw] max-w-3xl pointer-events-none"
      >
        <Image
          src="/assets/small_bag.svg" // Smaller bag PNG
          alt="Handcrafted leather bag - small"
        width={300}
          height={600}
          className="object-contain object-bottom drop-shadow-2xl"
        />
      </motion.div>

      {/* Fallback centered large bag for mobile/tablet */}
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-0 flex justify-center lg:hidden mt-12"
      >
        <div className="w-full max-w-md">
          <Image
            src="https://www.pngmart.com/files/16/Brown-Leather-Handbag-PNG-Photos.png"
            alt="Handcrafted leather bag"
            width={1400}
            height={1000}
            className="object-contain drop-shadow-2xl"
            priority
          />
        </div>
      </motion.div>
    </section>
  )
}