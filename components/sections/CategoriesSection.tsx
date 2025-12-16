"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer, scaleIn, hoverScale, tapScale } from "@/lib/animations"
import { categories } from "@/lib/constants"

export function CategoriesSection() {
  return (
    <section id="products" className="py-16 md:py-24 bg-brand-brown-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <motion.h2 
            variants={fadeInUp}
            className="font-playfair text-white text-3xl md:text-4xl lg:text-5xl mb-4"
          >
            Our Categories
          </motion.h2>
          <motion.p 
            variants={fadeInUp}
            className="font-poppins text-white/80 text-base md:text-lg max-w-2xl mx-auto"
          >
            Explore our premium collection of handcrafted leather products designed for the modern lifestyle
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={scaleIn}
              whileHover={hoverScale}
              whileTap={tapScale}
              className="relative h-72 md:h-80 lg:h-96 rounded-2xl overflow-hidden cursor-pointer group"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ 
                  backgroundImage: `url(${category.image})`,
                  backgroundColor: "#6f1d1b"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="font-montserrat text-white/70 text-xs uppercase tracking-wider">
                  {category.count} Products
                </span>
                <h3 className="font-playfair text-white text-2xl md:text-3xl font-bold mt-1">
                  {category.name}
                </h3>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "3rem" }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="h-0.5 bg-brand-gold mt-3"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
