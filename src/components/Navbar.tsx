"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import CartDrawer from "./CartDrawer";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Services", href: "#services" },
  { title: "Products", href: "#products" },
  { title: "Contact", href: "#contact" },
];

const menuVariants = {
  initial: { opacity: 0, y: -20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const, delay: 0.2 }
  }
};

const linkContainerVariants = {
  animate: {
    transition: { staggerChildren: 0.05, delayChildren: 0.1 }
  },
  exit: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 }
  }
};

const linkVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const }
  },
  exit: { 
    opacity: 0, 
    y: 20, 
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const }
  }
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openDrawer, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: isScrolled ? 1 : 0, y: isScrolled ? 0 : -100 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 px-8 py-4 flex justify-between items-center bg-white/95 backdrop-blur-md border-b border-black/5 shadow-sm"
      >
        {/* Brand Logo */}
        <div className="flex items-center justify-center w-14 h-14 shrink-0">
          <Image src="/logo.png" alt="KayLancar Logo" width={56} height={56} className="object-contain w-full h-full drop-shadow-md" priority />
        </div>

        <div className="flex items-center gap-6">
          {/* Admin Login Link */}
          <Link href="/admin/login" className="flex items-center gap-1.5 text-lg font-serif font-medium tracking-tight text-foreground hover:text-[#F17623] transition-colors duration-300">
            Login
          </Link>

          {/* Cart Button */}
          <button
            onClick={openDrawer}
            className="relative text-foreground hover:text-[#F17623] transition-colors duration-300 flex items-center justify-center"
          >
            <ShoppingBag className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#F17623] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>

          {/* Minimalist Menu Button */}
          <button 
            onClick={() => setIsOpen(true)}
            className={cn(
              "flex items-center justify-center text-foreground hover:text-[#F17623] transition-all duration-300",
              isOpen && "opacity-0 pointer-events-none"
            )}
          >
            <div className="flex flex-col gap-[5px] items-end">
              <span className="w-8 h-[1.5px] bg-current block"></span>
              <span className="w-5 h-[1.5px] bg-current block transition-all duration-300 group-hover:w-8"></span>
            </div>
          </button>
        </div>
      </motion.nav>
      <CartDrawer />

      {/* Fullscreen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex flex-col"
          >
            <div className="flex justify-end p-6">
              <button 
                onClick={() => setIsOpen(false)}
                className="w-14 h-14 rounded-full flex items-center justify-center bg-foreground text-background shadow-md transition-all duration-300 hover:bg-accent hover:scale-105 hover:rotate-90"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center w-full">
              <motion.div 
                variants={linkContainerVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex flex-row overflow-x-auto hide-scrollbar whitespace-nowrap gap-6 md:gap-10 items-center w-full px-6 md:flex-col md:overflow-visible md:w-auto md:px-0 md:whitespace-normal"
              >
                {navLinks.map((link, i) => (
                  <motion.div key={i} variants={linkVariants} className="overflow-hidden group">
                    <a 
                      href={link.href} 
                      onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(false);
                        const el = document.querySelector(link.href);
                        if(el) {
                          setTimeout(() => {
                            el.scrollIntoView({ behavior: 'smooth' });
                          }, 500);
                        }
                      }}
                      className="flex items-center text-5xl md:text-8xl font-bold tracking-tighter hover:text-accent transition-colors duration-300"
                    >
                      <span className="relative overflow-hidden block">
                        <span className="block group-hover:-translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]">
                          {link.title}
                        </span>
                        <span className="absolute top-0 left-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] text-accent">
                          {link.title}
                        </span>
                      </span>
                      <ArrowRight className="ml-4 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 w-8 h-8 md:w-16 md:h-16 text-accent" />
                    </a>
                  </motion.div>
                ))}
              </motion.div>
            </div>
            
            <div className="p-8 flex justify-between items-end border-t border-gray-200">
              <div className="text-sm font-medium">
                <p>PT. KayLancar</p>
                <p className="text-gray-500">Premium B2B Supplier</p>
              </div>
              <div className="flex gap-4 text-sm font-medium">
                <a href="#" className="hover:text-accent transition-colors">Instagram</a>
                <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
