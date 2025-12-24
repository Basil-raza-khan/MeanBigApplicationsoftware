"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "../ui/button"
import { fadeInUp, staggerContainer } from "@/lib/animations"

interface Product {
  name: string
  price: string
  image: string
}

interface BestProductsSectionProps {
  heading: string
  products: Product[]
}

export function BestProductsSection({ heading, products }: BestProductsSectionProps) {
  return (
    <section className="py-16 md:py-22 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Animated Heading */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="font-playfair text-brand-brown-dark text-4xl md:text-5xl lg:text-6xl"
          >
            {heading}
          </motion.h2>
        </motion.div>

        {/* Animated Product Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {products.map((product, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="group cursor-pointer"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="relative h-96 mb-6 overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-full"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                  />
                </motion.div>
                {/* Overlay on hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/20 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full"
                  >
                    <span className="text-brand-brown-dark font-semibold text-sm">View Details</span>
                  </motion.div>
                </motion.div>
              </div>
              <motion.h3
                className="font-playfair text-brand-brown-dark text-xl mb-2"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                {product.name}
              </motion.h3>
              <motion.p
                className="font-montserrat text-gray-700"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {product.price}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated Button */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex justify-start"
        >
          <motion.div
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Button className="bg-brand-brown-dark hover:bg-brand-brown rounded-full px-8 py-3 shadow-lg hover:shadow-xl transition-shadow">
              View All Products
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}