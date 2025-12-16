import React from "react";
import { motion } from "framer-motion";
import { Menu, Search, ChevronDown } from "lucide-react";
import { navigationItems, footerPages, footerPolicies, categories } from "@/lib/constants";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight, hoverScale, tapScale } from "@/lib/animations";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="relative w-full">
      <nav className="relative w-full bg-[#99582a] px-4 md:px-8 lg:px-16 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-['Montez'] text-white text-2xl md:text-3xl"
          >
            Leather Brothers
          </motion.h1>

          <ul className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navigationItems.map((item, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <a
                  href={item.href}
                  className={`font-['Montserrat'] text-white text-sm tracking-wide hover:opacity-80 transition-opacity ${
                    item.active ? "font-bold" : "font-light"
                  }`}
                >
                  {item.label}
                </a>
              </motion.li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 text-white"
            >
              <Search className="w-6 h-6" />
            </motion.button>
            <button 
              className="lg:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="lg:hidden mt-4 pb-4"
          >
            {navigationItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`block py-2 font-['Montserrat'] text-white text-sm ${
                  item.active ? "font-bold" : "font-light"
                }`}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </nav>

      <div className="relative w-full h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full object-cover"
          alt="Header image"
          src="/figmaAssets/header-image.png"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fffaef]/30" />
      </div>

      <img
        className="w-full h-12 md:h-16 lg:h-20 object-cover"
        alt="Decorative frame"
        src="/figmaAssets/frame.svg"
      />

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-14 h-20 md:w-16 md:h-24 flex items-center justify-center bg-[#6f1d1b] rounded-full shadow-lg cursor-pointer z-10"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="w-8 h-8 text-white" />
        </motion.div>
      </motion.div>
    </header>
  );
};

const AboutSection = () => (
  <section id="about" className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          <img
            className="w-full max-w-md lg:max-w-lg mx-auto rounded-lg shadow-xl"
            alt="About us"
            src="/figmaAssets/about-us-image.svg"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-6"
        >
          <motion.span 
            variants={fadeInUp}
            className="text-[#99582a] font-['Montserrat'] text-sm font-semibold tracking-wider uppercase"
          >
            About Us
          </motion.span>
          <motion.h2 
            variants={fadeInUp}
            className="font-['Playfair_Display'] text-[#432818] text-3xl md:text-4xl lg:text-5xl leading-tight"
          >
            Crafting Premium <span className="text-[#ffb703] font-bold">Leather</span> Since 1990
          </motion.h2>
          <motion.p 
            variants={fadeInUp}
            className="font-['Montserrat'] text-gray-600 text-base md:text-lg leading-relaxed"
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Button 
              className="bg-[#6f1d1b] hover:bg-[#432818] text-white px-8 py-6 rounded-lg font-['Montserrat'] text-base transition-all duration-300"
            >
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

const CategoriesSection = () => (
  <section id="products" className="py-16 md:py-24 bg-[#432818]">
    <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-12"
      >
        <motion.h2 
          variants={fadeInUp}
          className="font-['Playfair_Display'] text-white text-3xl md:text-4xl lg:text-5xl mb-4"
        >
          Our Categories
        </motion.h2>
        <motion.p 
          variants={fadeInUp}
          className="font-['Poppins'] text-white/80 text-base md:text-lg max-w-2xl mx-auto"
        >
          Explore our premium collection of handcrafted leather products
        </motion.p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {categories.map((category, index) => (
          <motion.div
            key={index}
            variants={scaleIn}
            whileHover={hoverScale}
            whileTap={tapScale}
            className="relative h-64 md:h-80 rounded-xl overflow-hidden cursor-pointer group"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="font-['Montserrat'] text-white/80 text-xs uppercase tracking-wider">
                Categories
              </span>
              <h3 className="font-['Playfair_Display'] text-white text-2xl md:text-3xl font-bold">
                {category.name}
              </h3>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

const ProductShowcase = () => (
  <section className="py-16 md:py-24 relative overflow-hidden">
    <div className="absolute top-10 right-10 w-20 h-20 bg-[#ffb703] rounded-full opacity-50" />
    <div className="absolute bottom-10 left-10 w-16 h-16 bg-[#ffb703] rounded-full opacity-50" />
    
    <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
      >
        <motion.div variants={slideInLeft} className="space-y-6">
          <h2 className="font-['Playfair_Display'] text-[#432818] text-3xl md:text-4xl lg:text-5xl leading-tight">
            Shop the Best Selection of <span className="text-[#ffb703] font-bold">Leather Bags</span>
          </h2>
          <p className="font-['Montserrat'] text-gray-600 text-base md:text-lg leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Discover our exclusive collection of premium leather bags
            crafted with precision and care.
          </p>
          <Button 
            className="bg-[#99582a] hover:bg-[#6f1d1b] text-white px-8 py-6 rounded-lg font-['Montserrat'] text-base transition-all duration-300"
          >
            Shop Now
          </Button>
        </motion.div>

        <motion.div 
          variants={slideInRight}
          className="relative"
        >
          <img
            src="/figmaAssets/bag-01.png"
            alt="Featured Bag"
            className="w-full max-w-md mx-auto"
          />
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const VideoSection = () => (
  <section className="py-16 md:py-24 bg-[#fffaef]">
    <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-12"
      >
        <motion.h2 
          variants={fadeInUp}
          className="font-['Playfair_Display'] text-[#432818] text-3xl md:text-4xl lg:text-5xl mb-4"
        >
          Watch Our Story
        </motion.h2>
        <motion.p 
          variants={fadeInUp}
          className="font-['Poppins'] text-gray-600 text-base md:text-lg max-w-2xl mx-auto"
        >
          Discover the artistry behind our leather craftsmanship
        </motion.p>
      </motion.div>

      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl"
      >
        <img
          className="w-full h-auto"
          alt="Video thumbnail"
          src="/figmaAssets/group-19878.png"
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-all"
        >
          <div className="w-0 h-0 border-t-8 border-b-8 border-l-12 border-transparent border-l-[#432818] ml-1" />
        </motion.button>
      </motion.div>
    </div>
  </section>
);

const TestimonialsSection = () => (
  <section className="py-16 md:py-24 bg-gradient-to-br from-[#432818] to-[#6f1d1b]">
    <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="text-center mb-12"
      >
        <motion.h2 
          variants={fadeInUp}
          className="font-['Playfair_Display'] text-white text-3xl md:text-4xl lg:text-5xl mb-4"
        >
          What Our Clients Say
        </motion.h2>
        <motion.p 
          variants={fadeInUp}
          className="font-['Poppins'] text-white/80 text-base md:text-lg max-w-2xl mx-auto"
        >
          Hear from our satisfied customers around the world
        </motion.p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-6"
      >
        {[1, 2, 3].map((_, index) => (
          <motion.div
            key={index}
            variants={fadeInUp}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8"
          >
            <div className="flex gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-[#ffb703] text-lg">★</span>
              ))}
            </div>
            <p className="font-['Montserrat'] text-white/90 text-sm md:text-base leading-relaxed mb-6">
              "The quality of leather products is exceptional. I've been a customer for years and always impressed with the craftsmanship."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#ffb703]" />
              <div>
                <p className="font-['Montserrat'] text-white font-semibold text-sm">John Smith</p>
                <p className="font-['Montserrat'] text-white/60 text-xs">CEO, Tech Corp</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

const NewsletterSection = () => (
  <section className="py-16 md:py-24 bg-[#190d06]">
    <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-2xl"
      >
        <motion.h2 
          variants={fadeInUp}
          className="font-['Montserrat'] text-white text-3xl md:text-4xl lg:text-5xl mb-4"
        >
          <span className="font-light">Subscribe to our</span>
          <br />
          <span className="font-bold">Newsletter</span>
        </motion.h2>
        <motion.p 
          variants={fadeInUp}
          className="font-['Montserrat'] text-white/70 text-base leading-relaxed mb-8"
        >
          Stay updated with our latest collections, exclusive offers, and leather care tips.
        </motion.p>
        <motion.div 
          variants={fadeInUp}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 px-6 py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 font-['Montserrat'] text-sm focus:outline-none focus:border-[#ffb703] transition-colors"
          />
          <Button className="bg-[#ffb703] hover:bg-[#e5a503] text-[#190d06] px-8 py-4 rounded-lg font-['Montserrat'] font-semibold transition-all duration-300">
            Subscribe
          </Button>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#190d06] py-12 md:py-16">
    <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <div>
          <h3 className="font-['Montez'] text-white text-2xl mb-4">Leather Brothers</h3>
          <p className="font-['Montserrat'] text-white/70 text-sm leading-relaxed mb-6">
            Crafting premium leather products since 1990. Quality, tradition, and excellence in every piece.
          </p>
          <div className="flex gap-4">
            {["FB", "TW", "IG", "LI"].map((social) => (
              <motion.a
                key={social}
                href="#"
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white text-xs font-['Montserrat'] hover:bg-[#ffb703] hover:text-[#190d06] transition-colors"
              >
                {social}
              </motion.a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-['Montserrat'] font-semibold text-white text-lg mb-4">Pages</h4>
          <ul className="space-y-2">
            {footerPages.map((page, index) => (
              <li key={index}>
                <a href="#" className="font-['Montserrat'] text-white/70 text-sm hover:text-[#ffb703] transition-colors">
                  {page}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-['Montserrat'] font-semibold text-white text-lg mb-4">Policies</h4>
          <ul className="space-y-2">
            {footerPolicies.map((policy, index) => (
              <li key={index}>
                <a href="#" className="font-['Montserrat'] text-white/70 text-sm hover:text-[#ffb703] transition-colors">
                  {policy}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-['Montserrat'] font-semibold text-white text-lg mb-4">Contact Info</h4>
          <address className="font-['Montserrat'] text-white/70 text-sm leading-relaxed not-italic">
            <p className="mb-2">202 Helga Springs Rd, Crawford TN 354</p>
            <p className="mb-2">admin@leatherbrothers.com</p>
            <p>+456 888 999</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8">
        <p className="text-center font-['Montserrat'] text-white/50 text-sm">
          © 2024 Leather Brothers. All rights reserved
        </p>
      </div>
    </div>
  </footer>
);

export const ElementLeatherBrothers = (): JSX.Element => {
  return (
    <div className="bg-[#fffaef] overflow-x-hidden w-full">
      <Header />
      <main>
        <AboutSection />
        <CategoriesSection />
        <ProductShowcase />
        <VideoSection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
};
