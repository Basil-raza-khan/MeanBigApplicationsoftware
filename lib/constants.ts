export const navigationItems = [
  { label: "HOME", href: "/", active: true },
  { label: "About Us", href: "#about", active: false },
  { label: "Products", href: "#products", active: false },
  { label: "News", href: "#news", active: false },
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
  { id: 1, name: "Wallets", image: "/images/category-01.png", count: 45 },
  { id: 2, name: "Bags", image: "/images/category-02.png", count: 32 },
  { id: 3, name: "Belts", image: "/images/category-03.png", count: 28 },
];

export const products = [
  { id: 1, name: "Classic Leather Bag", price: 299, image: "/images/product-01.png", category: "Bags" },
  { id: 2, name: "Premium Wallet", price: 149, image: "/images/product-02.png", category: "Wallets" },
  { id: 3, name: "Designer Belt", price: 199, image: "/images/product-03.png", category: "Belts" },
  { id: 4, name: "Travel Bag", price: 399, image: "/images/product-04.png", category: "Bags" },
];

export const testimonials = [
  {
    id: 1,
    name: "John Smith",
    role: "CEO, Tech Corp",
    text: "The quality of leather products is exceptional. I've been a customer for years and always impressed with the craftsmanship.",
    rating: 5,
    avatar: "/images/avatar-1.png"
  },
  {
    id: 2,
    name: "Sarah Johnson", 
    role: "Designer",
    text: "Beautiful craftsmanship and attention to detail. Highly recommend Leather Brothers for premium leather goods!",
    rating: 5,
    avatar: "/images/avatar-2.png"
  },
  {
    id: 3,
    name: "Michael Brown",
    role: "Entrepreneur",
    text: "Outstanding customer service and premium quality products. Worth every penny spent on these timeless pieces.",
    rating: 5,
    avatar: "/images/avatar-3.png"
  }
];
