"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart, 
  Settings, 
  Menu,
  X,
  LogOut,
  Bell,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSidebar } from "@/hooks/useNavigation"
import { cn } from "@/lib/utils"

const sidebarItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { label: "Settings", href: "/admin/settings", icon: Settings },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isOpen: sidebarOpen, open: openSidebar, close: closeSidebar } = useSidebar()
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-muted flex">
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-brand-brown-darker transform transition-transform duration-300 lg:translate-x-0 lg:static",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <Link href="/" className="font-montez text-white text-2xl">
              Leather Brothers
            </Link>
            <button 
              className="lg:hidden text-white"
              onClick={closeSidebar}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeSidebar}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl font-montserrat text-sm transition-all",
                    isActive 
                      ? "bg-brand-gold text-brand-brown-darker font-semibold" 
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </Link>
              )
            })}
          </nav>

          <div className="p-4 border-t border-white/10">
            <Link href="/">
              <Button variant="ghost" className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10 gap-3">
                <LogOut className="w-5 h-5" />
                Back to Site
              </Button>
            </Link>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 bg-card border-b border-border px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden"
              onClick={openSidebar}
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="font-playfair text-xl md:text-2xl text-foreground">
              Admin Panel
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-brand-brown-light" />
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
