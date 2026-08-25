"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);
  
  return (
    <footer id="contact" ref={containerRef} className="bg-accent text-white overflow-hidden relative min-h-screen flex flex-col justify-between">
      
      <div className="pt-24 px-6 md:px-16 max-w-7xl mx-auto w-full flex-1 flex flex-col md:flex-row justify-between gap-12 z-10">
        <div className="max-w-md">
          <h3 className="text-2xl font-bold mb-6 text-white drop-shadow-sm">PT. KayLancar</h3>
          <p className="text-white/80 mb-8 leading-relaxed font-medium">
            Elevating your culinary creations with premium wrappers. Supplying the best businesses with consistency, hygiene, and unmatched quality.
          </p>
          <div className="text-white/80 font-medium">
            <p className="font-bold text-white mb-2">Office Address</p>
            <p>123 Culinary Avenue, Food District</p>
            <p>Jakarta, Indonesia 12345</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-24">
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm drop-shadow-sm">Admin Contact</h4>
            <div className="text-white/80 space-y-3 font-medium">
              <p className="font-bold text-white">Ibelreksa</p>
              <a href="mailto:admin@kaylancar.com" className="block hover:text-white hover:underline transition-all">admin@kaylancar.com</a>
              <a href="tel:+628123456789" className="block hover:text-white hover:underline transition-all">+62 812-345-6789</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm drop-shadow-sm">Marketing</h4>
            <div className="text-white/80 space-y-3 font-medium">
              <p className="font-bold text-white">Saparudin</p>
              <a href="mailto:marketing@kaylancar.com" className="block hover:text-white hover:underline transition-all">marketing@kaylancar.com</a>
              <a href="tel:+628987654321" className="block hover:text-white hover:underline transition-all">+62 898-765-4321</a>
            </div>
          </div>
        </div>
      </div>

      <motion.div style={{ y }} className="w-full text-center mt-12 z-0 relative">
        <h1 className="text-[15vw] font-bold tracking-tighter leading-none text-white/20 select-none">
          KAYLANCAR
        </h1>
      </motion.div>

      <div className="border-t border-white/20 p-6 flex flex-col md:flex-row justify-between items-center text-white/80 text-sm z-10 relative bg-accent">
        <p className="font-medium">&copy; {new Date().getFullYear()} PT. KayLancar. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0 font-medium">
          <a href="#" className="hover:text-white hover:underline transition-all">Privacy Policy</a>
          <a href="#" className="hover:text-white hover:underline transition-all">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
}
