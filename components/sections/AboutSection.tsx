"use client"

import React from "react"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-30 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="absolute -top-4 -left-4 w-full h-full bg-brand-gold/20 rounded-2xl" />
              <div 
                className="relative w-full aspect-[4/5] rounded-2xl bg-brand-brown-light/20"
                />
                <Image 
                  src="https://m.media-amazon.com/images/I/61pee2pxO-L._AC_UY1000_.jpg"
                  alt="Leather craftsmanship"
                  fill
                  className="object-contain rounded-2xl"
                />
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-brand-brown-dark/20 rounded-2xl" />
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6 order-1 lg:order-2"
          >
            <motion.span 
              variants={fadeInUp}
              className="inline-block text-brand-brown-light font-montserrat text-sm font-semibold tracking-wider uppercase"
            >
              About Us
            </motion.span>
            <motion.h2 
              variants={fadeInUp}
              className="font-playfair text-brand-brown-dark text-3xl md:text-4xl lg:text-5xl leading-tight"
            >
              Crafting Premium{" "}
              <span className="text-brand-gold font-bold">Leather</span>
              <br />Since 1990
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="font-montserrat text-gray-600 text-base md:text-lg leading-relaxed"
            >
              For over three decades, we have dedicated ourselves to the art of 
              leather craftsmanship. Each piece tells a story of tradition, 
              quality, and timeless elegance that transcends generations.
            </motion.p>
            <motion.p 
              variants={fadeInUp}
              className="font-montserrat text-gray-600 text-base md:text-lg leading-relaxed"
            >
              Our skilled artisans combine traditional techniques with modern 
              innovation to create products that are not just accessories, but 
              heirlooms meant to last a lifetime.
            </motion.p>
            <motion.div variants={fadeInUp} className="pt-4">
              <Button size="xl" className="rounded-lg">
                Learn More About Us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
