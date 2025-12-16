"use client"

import React from "react"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer } from "@/lib/animations"
import { testimonials } from "@/lib/constants"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-brand-brown-dark to-brand-brown">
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
            What Our Clients Say
          </motion.h2>
          <motion.p 
            variants={fadeInUp}
            className="font-poppins text-white/80 text-base md:text-lg max-w-2xl mx-auto"
          >
            Hear from our satisfied customers around the world
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={fadeInUp}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="font-montserrat text-white/90 text-sm md:text-base leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-gold to-brand-brown-light" />
                <div>
                  <p className="font-montserrat text-white font-semibold text-sm">
                    {testimonial.name}
                  </p>
                  <p className="font-montserrat text-white/60 text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
