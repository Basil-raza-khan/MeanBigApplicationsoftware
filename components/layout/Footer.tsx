"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { footerPages, footerPolicies } from "@/lib/constants"
import { fadeInUp, staggerContainer } from "@/lib/animations"
import Image from "next/image"

const socialLinks = [
  { name: "FB", href: "#" },
  { name: "TW", href: "#" },
  { name: "IG", href: "#" },
  { name: "LI", href: "#" },
]

export function Footer() {
  return (
    <footer className="relative bg-brand-brown-darker py-4 md:py-8">
      {/* Newsletter section with bag on the left */}
      <div className="relative max-w-8xl mx-auto px-4 md:px-8 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-8 items-center mb-4">
          {/* Bag image - left side */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative order-2 lg:order-1 bottom-28 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-lg lg:max-w-2xl">
              <Image
                src="/assets/footer_image.svg"
                alt="Elegant leather duffel bag"
                width={1600}
                height={1200}
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>

          {/* Newsletter text + form - right side */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center lg:text-left order-1 lg:order-2 space-y-4"
          >
            <motion.h2
              variants={fadeInUp}
              className="font-playfair text-white text-4xl md:text-5xl lg:text-6xl leading-tight"
            >
              Subscribe to our Newsletter
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="font-montserrat text-white/70 text-base md:text-lg max-w-xl mb-4">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto lg:mx-0">
              <input
                type="email"
                placeholder="Input your email address in here"
                className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-white/50 focus:outline-none focus:border-brand-gold"
              />
              <button className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <span className="text-2xl text-brand-brown-dark font-bold">→</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer links and info */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-4"
        >
          <motion.div variants={fadeInUp}>
            <h3 className="font-montez text-white text-2xl mb-4">Elegant Leather</h3>
            <p className="font-montserrat text-white/70 text-sm leading-relaxed mb-4">
              Crafting premium leather products since 1990. Quality, tradition, and excellence in every piece.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1, backgroundColor: "#ffb703" }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white text-xs font-montserrat transition-colors"
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h4 className="font-montserrat font-semibold text-white text-lg mb-2">Pages</h4>
            <ul className="space-y-1">
              {footerPages.map((page) => (
                <li key={page.label}>
                  <Link 
                    href={page.href} 
                    className="font-montserrat text-white/70 text-sm hover:text-brand-gold transition-colors"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h4 className="font-montserrat font-semibold text-white text-lg mb-2">Policies</h4>
            <ul className="space-y-1">
              {footerPolicies.map((policy) => (
                <li key={policy.label}>
                  <Link 
                    href={policy.href} 
                    className="font-montserrat text-white/70 text-sm hover:text-brand-gold transition-colors"
                  >
                    {policy.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h4 className="font-montserrat font-semibold text-white text-lg mb-2">Contact Info</h4>
            <address className="font-montserrat text-white/70 text-sm leading-relaxed not-italic space-y-1">
              <p>202 Helga Springs Rd, Crawford TN 354</p>
              <p>admin@leatherbrothers.com</p>
              <p>+456 888 999</p>
            </address>
          </motion.div>
        </motion.div>

        <div className="border-t border-white/10 pt-2">
          <p className="text-center font-montserrat text-white/50 text-sm">
            © 2024 Elegant Leather. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}