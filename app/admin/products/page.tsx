"use client"

import React from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/animations"
import { products } from "@/lib/constants"
import { Plus, Search, Edit2, Trash2 } from "lucide-react"

export default function ProductsPage() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-playfair text-2xl md:text-3xl text-foreground mb-2">
            Products
          </h2>
          <p className="font-montserrat text-muted-foreground">
            Manage your product inventory
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Product
        </Button>
      </motion.div>

      <motion.div variants={fadeInUp}>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="Search products..." 
            className="pl-10 h-12 font-montserrat"
          />
        </div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {products.map((product) => (
          <motion.div
            key={product.id}
            variants={scaleIn}
            whileHover={{ y: -5 }}
          >
            <Card className="overflow-hidden group">
              <div className="relative aspect-square bg-muted">
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ 
                    backgroundImage: `url(${product.image})`,
                    backgroundColor: "hsl(var(--muted))"
                  }}
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-card flex items-center justify-center"
                  >
                    <Edit2 className="w-4 h-4 text-foreground" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-destructive flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4 text-destructive-foreground" />
                  </motion.button>
                </div>
              </div>
              <CardContent className="p-4">
                <span className="font-montserrat text-xs text-primary uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="font-playfair text-lg font-semibold text-foreground mt-1">
                  {product.name}
                </h3>
                <p className="font-montserrat text-brand-gold font-bold text-xl mt-2">
                  ${product.price}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
