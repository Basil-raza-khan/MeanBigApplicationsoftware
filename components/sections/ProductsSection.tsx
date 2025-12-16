"use client"

import React from "react"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations"
import { products } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import { ShoppingBag } from "lucide-react"

export function ProductsSection() {
  return (
    <section className="py-16 md:py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <motion.span 
            variants={fadeInUp}
            className="inline-block text-brand-brown-light font-montserrat text-sm font-semibold tracking-wider uppercase mb-2"
          >
            Featured
          </motion.span>
          <motion.h2 
            variants={fadeInUp}
            className="font-playfair text-brand-brown-dark text-3xl md:text-4xl lg:text-5xl mb-4"
          >
            Best Selling Products
          </motion.h2>
          <motion.p 
            variants={fadeInUp}
            className="font-poppins text-gray-600 text-base md:text-lg max-w-2xl mx-auto"
          >
            Discover our most loved leather goods, crafted with precision and care
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={scaleIn}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ 
                    backgroundImage: `url(${product.image})`,
                    backgroundColor: "#e5e5e5"
                  }}
                />
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ scale: 1.1 }}
                  className="absolute bottom-4 right-4 w-12 h-12 bg-brand-brown rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <ShoppingBag className="w-5 h-5" />
                </motion.button>
              </div>
              <div className="p-5">
                <span className="font-montserrat text-brand-brown-light text-xs uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="font-playfair text-brand-brown-dark text-lg font-semibold mt-1">
                  {product.name}
                </h3>
                <p className="font-montserrat text-brand-gold font-bold text-xl mt-2">
                  ${product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="xl" variant="outline" className="border-brand-brown text-brand-brown hover:bg-brand-brown hover:text-white">
            View All Products
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
