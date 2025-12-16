"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { footerPages, footerPolicies } from "@/lib/constants"
import { fadeInUp, staggerContainer } from "@/lib/animations"

const socialLinks = [
  { name: "FB", href: "#" },
  { name: "TW", href: "#" },
  { name: "IG", href: "#" },
  { name: "LI", href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-brand-brown-darker py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          <motion.div variants={fadeInUp}>
            <h3 className="font-montez text-white text-2xl mb-4">Leather Brothers</h3>
            <p className="font-montserrat text-white/70 text-sm leading-relaxed mb-6">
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
            <h4 className="font-montserrat font-semibold text-white text-lg mb-4">Pages</h4>
            <ul className="space-y-2">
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
            <h4 className="font-montserrat font-semibold text-white text-lg mb-4">Policies</h4>
            <ul className="space-y-2">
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
            <h4 className="font-montserrat font-semibold text-white text-lg mb-4">Contact Info</h4>
            <address className="font-montserrat text-white/70 text-sm leading-relaxed not-italic space-y-2">
              <p>202 Helga Springs Rd, Crawford TN 354</p>
              <p>admin@leatherbrothers.com</p>
              <p>+456 888 999</p>
            </address>
          </motion.div>
        </motion.div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-center font-montserrat text-white/50 text-sm">
            © 2024 Leather Brothers. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
