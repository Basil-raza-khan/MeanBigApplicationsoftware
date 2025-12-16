import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Leather Brothers - Premium Leather Goods",
  description: "Handcrafted premium leather products since 1990. Discover timeless elegance in our collection of bags, wallets, and belts.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
