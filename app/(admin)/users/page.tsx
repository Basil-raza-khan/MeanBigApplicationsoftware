"use client"

import React from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { staggerContainer, fadeInUp } from "@/lib/animations"
import { Plus, Search, MoreVertical } from "lucide-react"

const users = [
  { id: 1, name: "John Smith", email: "john@example.com", role: "Customer", status: "Active", orders: 12 },
  { id: 2, name: "Sarah Johnson", email: "sarah@example.com", role: "Customer", status: "Active", orders: 8 },
  { id: 3, name: "Michael Brown", email: "michael@example.com", role: "Admin", status: "Active", orders: 0 },
  { id: 4, name: "Emily Davis", email: "emily@example.com", role: "Customer", status: "Inactive", orders: 3 },
  { id: 5, name: "David Wilson", email: "david@example.com", role: "Customer", status: "Active", orders: 15 },
]

export default function UsersPage() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-playfair text-2xl md:text-3xl text-brand-brown-dark mb-2">
            Users
          </h2>
          <p className="font-montserrat text-gray-600">
            Manage your customers and team members
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add User
        </Button>
      </motion.div>

      <motion.div variants={fadeInUp}>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input 
            placeholder="Search users..." 
            className="pl-10 h-12 font-montserrat"
          />
        </div>
      </motion.div>

      <motion.div variants={fadeInUp}>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left py-4 px-6 font-montserrat text-sm font-semibold text-gray-600">User</th>
                    <th className="text-left py-4 px-6 font-montserrat text-sm font-semibold text-gray-600">Role</th>
                    <th className="text-left py-4 px-6 font-montserrat text-sm font-semibold text-gray-600">Status</th>
                    <th className="text-left py-4 px-6 font-montserrat text-sm font-semibold text-gray-600">Orders</th>
                    <th className="text-left py-4 px-6 font-montserrat text-sm font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <motion.tr 
                      key={user.id}
                      whileHover={{ backgroundColor: "rgba(255, 250, 239, 0.5)" }}
                      className="border-b last:border-0 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-brand-brown-light flex items-center justify-center text-white font-montserrat font-semibold">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-montserrat text-sm font-medium">{user.name}</p>
                            <p className="font-montserrat text-xs text-gray-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-montserrat font-medium ${
                          user.role === "Admin" 
                            ? "bg-purple-100 text-purple-700"
                            : "bg-gray-100 text-gray-700"
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-montserrat font-medium ${
                          user.status === "Active" 
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-montserrat text-sm">{user.orders}</td>
                      <td className="py-4 px-6">
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
