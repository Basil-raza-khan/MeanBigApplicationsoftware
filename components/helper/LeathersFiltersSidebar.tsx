"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface LeathersFiltersSidebarProps {
  showFilters: boolean
}

export function LeathersFiltersSidebar({ showFilters }: LeathersFiltersSidebarProps) {
  return (
    <AnimatePresence>
      {showFilters && (
        <motion.aside
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-1 space-y-8 sticky top-8 h-fit"
        >
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="font-montserrat font-semibold text-lg mb-4">Leather Type</h3>
            <div className="space-y-3">
              {["Grain", "Nubuck", "Split", "Lining"].map((type) => (
                <div key={type} className="flex items-center gap-3">
                  <Checkbox id={type} />
                  <Label htmlFor={type} className="font-montserrat text-sm cursor-pointer">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="font-montserrat font-semibold text-lg mb-4">Texture</h3>
            <Select>
              <SelectTrigger className="rounded-full">
                <SelectValue placeholder="Select texture" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="smooth">Smooth</SelectItem>
                <SelectItem value="tumbled">Naturally Tumbled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="font-montserrat font-semibold text-lg mb-4">Finish</h3>
            <Select>
              <SelectTrigger className="rounded-full">
                <SelectValue placeholder="Select finish" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="oiled">Oiled</SelectItem>
                <SelectItem value="waxy">Waxy</SelectItem>
                <SelectItem value="semi-aniline">Semi-Aniline</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="font-montserrat font-semibold text-lg mb-4">Waterproof</h3>
            <Select>
              <SelectTrigger className="rounded-full">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-4">
            <Button className="flex-1 bg-brand-gold hover:bg-brand-gold/90 rounded-full text-brand-brown-dark font-semibold">
              Apply Filters
            </Button>
            <Button variant="outline" className="flex-1 rounded-full">
              Clear Filters
            </Button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}