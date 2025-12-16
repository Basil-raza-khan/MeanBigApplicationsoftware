"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Lock, User, ArrowRight } from "lucide-react"

export default function RegisterPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
      <CardHeader className="space-y-1 text-center pb-2">
        <CardTitle className="font-playfair text-2xl md:text-3xl text-brand-brown-dark">
          Create Account
        </CardTitle>
        <CardDescription className="font-montserrat text-gray-600">
          Join Leather Brothers today
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="font-montserrat text-sm font-medium text-gray-700">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input 
                type="text" 
                placeholder="Enter your name"
                className="pl-10 h-12 font-montserrat"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-montserrat text-sm font-medium text-gray-700">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="pl-10 h-12 font-montserrat"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="font-montserrat text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input 
                type="password" 
                placeholder="Create a password"
                className="pl-10 h-12 font-montserrat"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-montserrat text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input 
                type="password" 
                placeholder="Confirm your password"
                className="pl-10 h-12 font-montserrat"
              />
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button type="submit" size="xl" className="w-full rounded-xl gap-2">
              Create Account
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </form>

        <div className="mt-6 text-center">
          <p className="font-montserrat text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="text-brand-brown-light hover:text-brand-brown font-semibold transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
