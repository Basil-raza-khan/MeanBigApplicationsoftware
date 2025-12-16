"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-brown-dark via-brand-brown to-brand-brown-light flex flex-col">
      <header className="p-4 md:p-6">
        <Link href="/" className="font-montez text-white text-2xl md:text-3xl">
          Leather Brothers
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {children}
        </motion.div>
      </main>
    </div>
  )
}
