"use client"

import React from "react"
import { motion } from "framer-motion"
import { staggerContainer } from "@/lib/animations"
import { leatherProducts } from "@/lib/constants"
import { LeathersProductCard } from "./LeathersProductCard"

interface LeathersProductsGridProps {
  showFilters: boolean
}

export function LeathersProductsGrid({ showFilters }: LeathersProductsGridProps) {
  return (
    <motion.div
      className={showFilters ? "lg:col-span-3" : "lg:col-span-4"}
      layout
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <motion.div
        variants={staggerContainer}
        // initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {leatherProducts.map((product) => (
          <LeathersProductCard key={product.id} product={product} />
        ))}
      </motion.div>
    </motion.div>
  )
}