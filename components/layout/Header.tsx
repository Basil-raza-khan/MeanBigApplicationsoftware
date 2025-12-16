"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, Search, X, User } from "lucide-react"
import { navigationItems } from "@/lib/constants"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      <nav className="w-full bg-brand-brown-light px-4 md:px-8 lg:px-16 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link href="/" className="font-montez text-white text-2xl md:text-3xl">
              Leather Brothers
            </Link>
          </motion.div>

          <ul className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navigationItems.map((item, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={item.href}
                  className={`font-montserrat text-white text-sm tracking-wide hover:text-brand-gold transition-colors ${
                    item.active ? "font-bold" : "font-light"
                  }`}
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 flex items-center justify-center text-white hover:text-brand-gold transition-colors"
            >
              <Search className="w-5 h-5" />
            </motion.button>
            
            <Link href="/login">
              <Button variant="ghost" size="icon" className="text-white hover:text-brand-gold hover:bg-white/10">
                <User className="w-5 h-5" />
              </Button>
            </Link>
            
            <button 
              className="lg:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4 overflow-hidden"
            >
              {navigationItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-3 font-montserrat text-white text-base hover:text-brand-gold transition-colors ${
                      item.active ? "font-bold" : "font-light"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 pt-4 border-t border-white/20">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="gold" className="w-full">
                    Sign In
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
