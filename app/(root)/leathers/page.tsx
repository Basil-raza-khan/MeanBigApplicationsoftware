"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import Link from "next/link" 
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LeathersFiltersSidebar } from "@/components/helper/LeathersFiltersSidebar"
import { LeathersProductsGrid } from "@/components/helper/LeathersProductsGrid"

export default function LeathersPage() {
  const [showFilters, setShowFilters] = useState(true)
  const [headerVisible, setHeaderVisible] = useState(false)
  const videoSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (videoSectionRef.current) {
        const videoSectionHeight = videoSectionRef.current.offsetHeight
        setHeaderVisible(window.scrollY < videoSectionHeight)
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check on mount
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
        <header className={`fixed top-0 left-0 right-0 z-50 bg-transparent py-6 md:py-8 transition-transform duration-300 ${
          headerVisible ? 'translate-y-0' : '-translate-y-full'
        }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <Link href="/" className="block">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-montez text-white text-3xl md:text-4xl lg:text-5xl text-center tracking-wider hover:opacity-80 transition-opacity"
            >
              Elegant Leather
            </motion.h2>
          </Link>
        </div>
      </header>
      {/* Hero Banner */}
      <section ref={videoSectionRef} className="relative h-80 min-h-80 overflow-hidden">
        <video
        src="/assets/leathersVideo.mp4"
        autoPlay
        loop
        playsInline
        muted
        className="absolute w-full h-full object-cover object-center inset-0"
        />
        {/* <div className="absolute inset-0 bg-black/40" /> */}

        <div className="relative h-full flex items-end pb-12 md:pb-3">
          <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 w-full">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-playfair text-white text-6xl md:text-8xl lg:text-9xl"
            >
              Leathers
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Filters + Products */}
      <section className="bg-brand-cream py-8 md:py-12 mb-28">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          {/* Top bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <p className="font-montserrat text-gray-700 text-lg">8 products</p>

            <div className="flex gap-4 items-center">
              <Select>
                <SelectTrigger className="w-40 rounded-full">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => setShowFilters(!showFilters)}
              >
                {showFilters ? "Hide filters" : "Show filters"}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-28">
            {/* Filters Sidebar */}
            <LeathersFiltersSidebar showFilters={showFilters} />

            {/* Products Grid */}
            <LeathersProductsGrid showFilters={showFilters} />
            
          </div>
        </div>
      </section>
    </>
  )
}