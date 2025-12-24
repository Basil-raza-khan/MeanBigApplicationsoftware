"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, Search, X, User } from "lucide-react"
import { navigationItems } from "@/lib/constants"
import { Button } from "@/components/ui/button"

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [isDarkBg, setIsDarkBg] = useState(true)

  useEffect(() => {
    let lastScrollYRef = 0

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      setScrolled(currentScrollY > 50)
      
      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollYRef && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      
      lastScrollYRef = currentScrollY

      // Detect background color of current section
      const sections = document.querySelectorAll('section')
      let isCreamBg = false

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        // Check if navbar is over this section
        if (rect.top <= 100 && rect.bottom >= 0) {
          // Check if background is brand-cream
          isCreamBg = section.classList.contains('bg-brand-cream')
        }
      })

      setIsDarkBg(!isCreamBg)
    }
    
    window.addEventListener('scroll', handleScroll)
    handleScroll() // Call on mount to set initial state
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const textColor = isDarkBg ? 'text-white' : 'text-black'
  const linkHoverColor = isDarkBg ? 'hover:text-white' : 'hover:text-black'
  const linkBaseColor = isDarkBg ? 'text-white/90' : 'text-black'

  const isActive = (href: string) => {
    if (href.startsWith('#')) {
      return typeof window !== 'undefined' && window.location.hash === href
    }
    return pathname === href
  }

  return (
    <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
      scrolled ? 'w-[95%] max-w-6xl' : 'w-[90%] max-w-5xl'
    } ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-32 opacity-0'}`}>
      <div className={`backdrop-blur-xl border rounded-2xl px-6 py-4 shadow-2xl transition-all duration-300 ${
        isDarkBg
          ? 'bg-white/10 border-white/20' 
          : 'bg-black/10 border-black/20'
      } ${scrolled ? (isDarkBg ? 'bg-white/20' : 'bg-black/20') : ''}`}>
        <div className="flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link href="/" className={`font-montez text-xl md:text-2xl font-bold ${textColor}`}>
              Elegant Leather
            </Link>
          </motion.div>

          <ul className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navigationItems.map((item, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <Link
                  href={item.href}
                  className={`font-montserrat text-sm tracking-wide transition-colors font-medium ${linkBaseColor} ${linkHoverColor} ${
                    pathname === item.href ? "font-bold" : "font-light"
                  }`}
                >
                  {item.label}
                </Link>
                {pathname === item.href && (
                  <motion.div
                    layoutId="activeDot" // Optional: smooth transition between dots if multiple active (but usually one)
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                    style={{
                      background: "#ffb703", // Bright amber/yellow for neon core
                      boxShadow: `
                        0 0 10px #ffb703,
                        0 0 20px #ffb703,
                        0 0 30px #ffb703,
                        0 0 40px rgba(255, 183, 3, 0.6),
                        0 0 60px rgba(255, 183, 3, 0.4)
                      `,
                    }}
                  />
                )}
              </motion.li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all ${linkBaseColor} ${linkHoverColor}`}
            >
              <Search className="w-5 h-5" />
            </motion.button>
            
            <Link href="/login">
              <Button variant="ghost" size="icon" className={`rounded-full ${linkBaseColor} ${linkHoverColor} hover:bg-white/10`}>
                <User className="w-5 h-5" />
              </Button>
            </Link>
            
            <button 
              className={`lg:hidden w-8 h-8 flex items-center justify-center ${textColor}`}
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
                    className={`block py-3 font-montserrat text-base transition-colors font-medium ${linkBaseColor} ${linkHoverColor} ${
                      pathname === item.href ? "font-bold" : "font-light"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {pathname === item.href && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.05 + 0.2 }}
                      className="w-2 h-2 bg-gradient-to-b from-amber-900 to-amber-700 rounded-full mx-auto mt-1"
                      style={{ boxShadow: '0 0 20px rgba(255, 255, 255, 0.8), 0 0 40px rgba(255, 193, 7, 0.4)' }}
                    />
                  )}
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
      </div>
    </nav>
  )
}
