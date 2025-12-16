"use client"

import React from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { staggerContainer, fadeInUp } from "@/lib/animations"
import { 
  DollarSign, 
  ShoppingBag, 
  Users, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"

const stats = [
  { 
    title: "Total Revenue", 
    value: "$45,231", 
    change: "+20.1%", 
    trend: "up",
    icon: DollarSign 
  },
  { 
    title: "Orders", 
    value: "356", 
    change: "+12.5%", 
    trend: "up",
    icon: ShoppingBag 
  },
  { 
    title: "Customers", 
    value: "2,103", 
    change: "+8.2%", 
    trend: "up",
    icon: Users 
  },
  { 
    title: "Conversion", 
    value: "3.2%", 
    change: "-0.4%", 
    trend: "down",
    icon: TrendingUp 
  },
]

const recentOrders = [
  { id: "#3210", customer: "John Smith", product: "Classic Leather Bag", amount: "$299", status: "Completed" },
  { id: "#3211", customer: "Sarah Johnson", product: "Premium Wallet", amount: "$149", status: "Processing" },
  { id: "#3212", customer: "Michael Brown", product: "Designer Belt", amount: "$199", status: "Pending" },
  { id: "#3213", customer: "Emily Davis", product: "Travel Bag", amount: "$399", status: "Completed" },
]

export default function DashboardPage() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={fadeInUp}>
        <h2 className="font-playfair text-2xl md:text-3xl text-foreground mb-2">
          Dashboard
        </h2>
        <p className="font-montserrat text-muted-foreground">
          Welcome back! Here's what's happening with your store.
        </p>
      </motion.div>

      <motion.div 
        variants={staggerContainer}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.title} variants={fadeInUp}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className={`flex items-center gap-1 text-sm font-montserrat font-medium ${
                    stat.trend === "up" ? "text-green-600" : "text-destructive"
                  }`}>
                    {stat.change}
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                  </span>
                </div>
                <div className="mt-4">
                  <p className="font-montserrat text-sm text-muted-foreground">{stat.title}</p>
                  <p className="font-playfair text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={fadeInUp}>
        <Card>
          <CardHeader>
            <CardTitle className="font-playfair text-xl text-foreground">
              Recent Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-montserrat text-sm font-semibold text-muted-foreground">Order ID</th>
                    <th className="text-left py-3 px-4 font-montserrat text-sm font-semibold text-muted-foreground">Customer</th>
                    <th className="text-left py-3 px-4 font-montserrat text-sm font-semibold text-muted-foreground hidden md:table-cell">Product</th>
                    <th className="text-left py-3 px-4 font-montserrat text-sm font-semibold text-muted-foreground">Amount</th>
                    <th className="text-left py-3 px-4 font-montserrat text-sm font-semibold text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <motion.tr 
                      key={order.id}
                      whileHover={{ backgroundColor: "hsl(var(--muted) / 0.5)" }}
                      className="border-b border-border last:border-0 transition-colors"
                    >
                      <td className="py-4 px-4 font-montserrat text-sm font-medium">{order.id}</td>
                      <td className="py-4 px-4 font-montserrat text-sm">{order.customer}</td>
                      <td className="py-4 px-4 font-montserrat text-sm text-muted-foreground hidden md:table-cell">{order.product}</td>
                      <td className="py-4 px-4 font-montserrat text-sm font-semibold">{order.amount}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-montserrat font-medium ${
                          order.status === "Completed" 
                            ? "bg-green-100 text-green-700"
                            : order.status === "Processing"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {order.status}
                        </span>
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
