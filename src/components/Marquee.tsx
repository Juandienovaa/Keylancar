"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Marquee() {
  const items = [
    "Premium Quality",
    "Fresh Ingredients",
    "Professional B2B Supplier",
    "100% Halal",
    "Hygienic Process"
  ];

  // Repeat items to fill screen
  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full bg-accent text-white py-6 overflow-hidden flex whitespace-nowrap items-center">
      <motion.div
        animate={{ x: [0, -1035] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
        className="flex items-center space-x-12 px-6 font-medium text-2xl md:text-3xl tracking-tight uppercase"
      >
        {duplicatedItems.map((item, i) => (
          <div key={i} className="flex items-center space-x-12">
            <span>{item}</span>
            <Star className="w-6 h-6 fill-white opacity-80" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
