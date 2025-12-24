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

const testimonials = [
  {
    id: 1,
    name: "Jonny Thomas",
    location: "Germany",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset...",
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
    avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Sarah Miller",
    location: "USA",
    text: "Another glowing review here about how amazing the leather products are. The craftsmanship is top-notch, and the quality exceeds expectations. I've been using my bag for months, and it still looks brand new!",
    imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
    avatarUrl: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Alex Chen",
    location: "Canada",
    text: "I absolutely love this duffel bag! The leather is soft yet durable, and the design is timeless. Perfect for weekend getaways. Highly recommend to anyone looking for premium leather goods.",
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
    avatarUrl: "https://randomuser.me/api/portraits/men/65.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-18 bg-brand-cream mb-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Title */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.h2 
            variants={fadeInUp}
            className="font-playfair text-brand-brown-dark text-4xl md:text-5xl lg:text-6xl mb-4"
          >
            What Our Clients Say!
          </motion.h2>
          <motion.p 
            variants={fadeInUp}
            className="font-montserrat text-gray-600 text-base md:text-lg max-w-3xl mx-auto"
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...
          </motion.p>
        </motion.div>

        {/* Carousel Wrapper */}
        <motion.div variants={fadeInUp} className="relative">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id}>
                  <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                    {/* Left: Bag Image */}
                    <div className="relative rounded-r-3xl overflow-hidden shadow-2xl">
                      <Image
                        src={testimonial.imageUrl}
                        alt={`${testimonial.name}'s favorite bag`}
                        width={800}
                        height={800}
                        className="object-cover w-full aspect-square"
                        priority
                      />
                      <div className="absolute inset-0 bg-black/30" />
                    </div>

                    {/* Right: Testimonial Text (without arrows here) */}
                    <div className="space-y-8 pt-16 text-left">
                      {/* Quote icon */}
                      <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center text-white text-5xl -translate-x-1">
                        “
                      </div>

                      <p className="font-montserrat text-brand-brown-dark text-base md:text-lg lg:text-xl leading-relaxed">
                        {testimonial.text}
                      </p>

                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden ring-4 ring-brand-gold/30">
                          <Image
                            src={testimonial.avatarUrl}
                            alt={testimonial.name}
                            width={64}
                            height={64}
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-playfair text-brand-brown-dark text-xl font-semibold">
                            {testimonial.name}
                          </p>
                          <p className="font-montserrat text-gray-600 text-sm">
                            {testimonial.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Fixed arrows - always in the same position, top-right of the right column */}
            <div className="absolute top-20 right-0 lg:right-8 flex gap-4 z-10 pointer-events-auto">
              <CarouselPrevious className="static w-12 h-12 bg-brand-gold text-brand-brown-dark border-none shadow-xl hover:bg-brand-gold/90 hover:scale-110 transition-transform">
                ←
              </CarouselPrevious>
              <CarouselNext className="static w-12 h-12 bg-brand-gold text-brand-brown-dark border-none shadow-xl hover:bg-brand-gold/90 hover:scale-110 transition-transform">
                →
              </CarouselNext>
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  )
}