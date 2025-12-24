"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { BestProductsSection } from "@/components/helper/BestProductsSection"
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations"

const featuredProducts = [
  {
    name: "Black Jacket",
    price: "PKR 650.000",
    image: "https://i.pinimg.com/474x/ba/34/0c/ba340c67ef074db74ea585b09bce162b.jpg",
  },
  {
    name: "Red Brown Jacket",
    price: "PKR 980.000",
    image: "https://www.flcrooks.com/cdn/shop/files/234902F24-92-2-WEB.webp?v=1720724224",
  },
  {
    name: "Black Evening Jacket",
    price: "PKR 1.200.000",
    image: "https://troprouge.com/wp-content/uploads/2019/01/98B07825-C390-495B-9D46-12197F5E5E93-683x1024.jpg",
  },
  {
    name: "Black Leather Jacket",
    price: "PKR 890.000",  
    image: "https://i.pinimg.com/564x/c1/13/42/c113429be063d5384eb15f67de996419.jpg",
  },
]

const jacketProducts = [
  {
    name: "Classic Leather Jacket",
    price: "PKR 1.500.000",
    image: "https://leatherskinshop.com/cdn/shop/articles/what-is-vintage-leather-jacket_9ebf0679-a97c-4f9c-8645-52734b8f7161_1600x.png?v=1752017759",
  },
  {
    name: "Bomber Jacket",
    price: "PKR 950.000",
    image: "https://i.pinimg.com/736x/24/dd/ca/24ddca462c19130c3b3e0f1fde054a62.jpg",
  },
  {
    name: "Denim Jacket",
    price: "PKR 750.000",
    image: "https://i.pinimg.com/736x/a7/d4/ef/a7d4efd7325bbe355b867b0534bb575a.jpg",
  },
  {
    name: "Winter Coat",
    price: "PKR 2.200.000",
    image: "https://www.soofnyc.com/cdn/shop/products/NT027-model-web_1800x.jpg?v=1528564578",
  },
]

export default function ProductsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-b from-brand-cream to-white overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <video
            src="/assets/prodBg1.mp4"
            autoPlay
            loop
            muted
            className="absolute inset-0 w-[100%] h-[100%] object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-32 md:pt-48 h-full flex items-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            <motion.p
              variants={fadeInUp}
              className="text-brand-cream font-montserrat text-sm md:text-base uppercase tracking-wider mb-4"
            >
              Made in Pakistan. Dedicated to Pakistan
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="font-playfair text-brand-cream text-5xl md:text-6xl lg:text-7xl leading-tight"
            >
              DISCOVER THE ART OF DRESSING UP
            </motion.h1>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Formal Woman */}
            <motion.div
              variants={slideInLeft}
              className="relative h-96 md:h-full min-h-96 rounded-3xl overflow-hidden shadow-2xl group cursor-pointer"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Image
                src="https://w0.peakpx.com/wallpaper/359/59/HD-wallpaper-beautiful-girl-in-leather-jacket-girls-model-jacket.jpg"
                alt="Formal Woman"
                fill
                className="object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-8 left-8 font-playfair text-white text-4xl md:text-5xl"
              >
                FORMAL WOMAN
              </motion.h2>
            </motion.div>

            <motion.div
              variants={slideInRight}
              className="grid grid-rows-2 gap-8"
            >
              {/* Casual Style */}
              <motion.div
                className="relative h-96 rounded-3xl overflow-hidden shadow-2xl group cursor-pointer"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Image
                  src="https://media.istockphoto.com/id/637540630/photo/handsome-tourist.jpg?s=612x612&w=0&k=20&c=3oF_kyCZz-31Ephy4DXZrdKxsev5mmWDTHxNRrac7qQ="
                  alt="Casual Style"
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-8 left-8 font-playfair text-white text-4xl md:text-5xl"
                >
                  CASUAL STYLE
                </motion.h2>
              </motion.div>

              {/* Formal Men */}
              <motion.div
                className="relative h-96 rounded-3xl overflow-hidden shadow-2xl group cursor-pointer"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Image
                  src="https://www.fjackets.com/product_images/uploaded_images/shirt-collar-jacket-brown.jpg"
                  alt="Formal Men"
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="absolute bottom-8 left-8 font-playfair text-white text-4xl md:text-5xl"
                >
                  FORMAL MEN
                </motion.h2>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Best Products Section */}
      <BestProductsSection
        heading="THE BEST DRESS FOR THE BEST WOMAN"
        products={featuredProducts}
      />

      {/* Best Jackets Section */}
      <BestProductsSection
        heading="BEST JACKET FOR YOUR HAPPINESS"
        products={jacketProducts}
      />
    </>
  )
}