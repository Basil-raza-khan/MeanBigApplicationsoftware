import { LeatherProduct } from "@/interfaces/ILeathers";

export const navigationItems = [
  { label: "HOME", href: "/", active: true },
  { label: "About Us", href: "#about", active: false },
  { label: "Products", href: "/product", active: false },
  { label: "Leathers", href: "/leathers", active: false },
  { label: "Contact Us", href: "#contact", active: false },
];

export const adminNavItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard" },
  { label: "Products", href: "/admin/products", icon: "Package" },
  { label: "Users", href: "/admin/users", icon: "Users" },
  { label: "Orders", href: "/admin/orders", icon: "ShoppingCart" },
  { label: "Settings", href: "/admin/settings", icon: "Settings" },
];

export const footerPages = [
  { label: "Blogs", href: "/blogs" },
  { label: "Our Stories", href: "/stories" },
  { label: "Mission / Vision", href: "/mission" },
  { label: "Company Overview", href: "/about" },
  { label: "NEWS", href: "/news" },
];

export const footerPolicies = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "FAQ's", href: "/faq" },
];

export const categories = [
  { id: 1, name: "Wallets", image: "/assets/product-01.png", count: 45 },
  { id: 2, name: "Bags", image: "/assets/product-02.png", count: 32 },
  { id: 3, name: "Belts", image: "/assets/product-03.png", count: 28 },
];

export const products = [
  { id: 1, name: "Classic Leather Bag", price: 299, image: "/assets/product-01.png", category: "Bags" },
  { id: 2, name: "Premium Wallet", price: 149, image: "/assets/product-02.png", category: "Wallets" },
  { id: 3, name: "Designer Belt", price: 199, image: "/assets/product-03.png", category: "Belts" },
  { id: 4, name: "Travel Bag", price: 399, image: "/assets/product-04.png", category: "Bags" },
];

export const testimonials = [
  {
    id: 1,
    name: "John Smith",
    role: "CEO, Tech Corp",
    text: "The quality of leather products is exceptional. I've been a customer for years and always impressed with the craftsmanship.",
    rating: 5,
    avatar: "/assets/avatar-1.png"
  },
  {
    id: 2,
    name: "Sarah Johnson", 
    role: "Designer",
    text: "Beautiful craftsmanship and attention to detail. Highly recommend Elegant Leather for premium leather goods!",
    rating: 5,
    avatar: "/assets/avatar-2.png"
  },
  {
    id: 3,
    name: "Michael Brown",
    role: "Entrepreneur",
    text: "Outstanding customer service and premium quality products. Worth every penny spent on these timeless pieces.",
    rating: 5,
    avatar: "/assets/avatar-3.png"
  }
];

export const leatherProducts: LeatherProduct[] = [
  {
    id: 1,
    name: "Old Harness",
    tags: ["Grain", "Smooth", "Oiled"],
    imageUrl: "/assets/mat1.png",
    videoUrl: "/assets/material1.mp4"
  },
  {
    id: 2,
    name: "Frosty",
    tags: ["Grain", "Naturally Tumbled", "Waxy"],
    imageUrl: "/assets/mat2.jpg",
    videoUrl: "/assets/material2.mp4"
  },
  {
    id: 3,
    name: "Silhouette W/P",
    tags: ["Grain", "Naturally Tumbled", "Semi-Aniline"],
    imageUrl: "/assets/mat3.jpg",
    videoUrl: "/assets/material3.mp4"
  },
  {
    id: 4,
    name: "Vintage Lining",
    tags: ["Lining", "Smooth", "Oiled"],
    imageUrl: "/assets/mat2.jpg",
    videoUrl: "/assets/material2.mp4"
  },
    {
    id: 5,
    name: "Nubuck Classic",
    tags: ["Nubuck", "Smooth", "Waxy"],
     imageUrl: "/assets/mat1.png",
    videoUrl: "/assets/material1.mp4"
    },
    {
    id: 6,
    name: "Split Hide",
    tags: ["Split", "Naturally Tumbled", "Semi-Aniline"],
    imageUrl: "/assets/mat3.jpg",
    videoUrl: "/assets/material3.mp4"
    },
    {
    id: 7,
    name: "Premium Grain",
    tags: ["Grain", "Smooth", "Oiled"],
    imageUrl: "/assets/mat4.jpg",
    videoUrl: "/assets/material2.mp4"
    },
    {
    id: 8, name: "Tumbled Nubuck",
    tags: ["Nubuck", "Naturally Tumbled", "Waxy"],
    imageUrl: "/assets/mat5.jpg",
    videoUrl: "/assets/material1.mp4"
    }
  // Add more products as needed
]