"use client"

import React from "react"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer } from "@/lib/animations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"

export function NewsletterSection() {
  return (
    <section className="py-16 md:py-24 bg-brand-brown-darker relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-brown/20 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <motion.h2 
            variants={fadeInUp}
            className="font-montserrat text-white text-3xl md:text-4xl lg:text-5xl mb-2"
          >
            <span className="font-light">Subscribe to our</span>
          </motion.h2>
          <motion.h2 
            variants={fadeInUp}
            className="font-montserrat text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Newsletter
          </motion.h2>
          <motion.p 
            variants={fadeInUp}
            className="font-montserrat text-white/70 text-base leading-relaxed mb-8"
          >
            Stay updated with our latest collections, exclusive offers, and leather care tips delivered straight to your inbox.
          </motion.p>
          <motion.form 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 h-14 px-6 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/50 font-montserrat focus:border-brand-gold focus:ring-brand-gold"
            />
            <Button 
              type="submit"
              variant="gold" 
              size="xl" 
              className="rounded-xl gap-2"
            >
              Subscribe
              <Send className="w-4 h-4" />
            </Button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  )
}
