"use client"

import React, { useRef, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { fadeInUp } from "@/lib/animations"

interface Product {
  id: number
  name: string
  imageUrl: string
  tags: string[]
  videoUrl: string
}

interface LeathersProductCardProps {
  product: Product
}

export function LeathersProductCard({ product }: LeathersProductCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseEnter = () => {
    setIsHovered(true)
    videoRef.current?.play()
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -10 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="bg-white rounded-3xl shadow-lg overflow-hidden group cursor-pointer"
    >
      <div className="relative h-96">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className={`object-cover group-hover:scale-105 transition-all duration-500 ${
            isHovered ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <video
          ref={videoRef}
          src={product.videoUrl}
          loop
          muted
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
      <div className="p-6 text-center">
        <h3 className="font-playfair text-brand-brown-dark text-2xl mb-3">
          {product.name}
        </h3>
        <div className="flex flex-wrap justify-center gap-2">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-full font-montserrat"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}