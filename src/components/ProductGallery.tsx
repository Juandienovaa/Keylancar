"use client";

import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { products } from "@/lib/data";
import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";

export default function ProductGallery() {
  const { addItem } = useCartStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="products" className="py-24 w-full relative flex flex-col items-center bg-[#2D2622] overflow-hidden">
      {/* Subtle Grid Overlay */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0H0v40' fill='none' stroke='%23ffffff' stroke-opacity='0.1' stroke-width='1'/%3E%3C/svg%3E")`
        }}
      ></div>
      <div className="mb-16 text-center relative z-10 px-4">
        <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-4">
          <span className="text-[#F8F5F0]">Our </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F17623] to-[#F4A261] drop-shadow-sm">
            Premium Products
          </span>
        </h2>
        <p className="text-[#F8F5F0]/70 mt-4 text-lg font-sans">
          Discover our selection of high-quality wrappers.
        </p>
      </div>

      <div className="w-full max-w-[1200px] mx-auto px-2 md:px-10 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8">
        {products.map((product, i) => {
          // Dynamically compute a 20% discount original price for display
          const originalPrice = product.price * 1.25;

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-[#F8F5F0] rounded-xl md:rounded-2xl shadow-xl border border-white/10 hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col relative z-10"
            >
              {/* Image Section */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Save 20% Badge */}
                <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-accent text-white text-[10px] md:text-xs font-bold px-2 py-1 md:px-3 md:py-1.5 rounded-full shadow-md z-10 uppercase tracking-wide">
                  Save 20%
                </div>
              </div>

              {/* Content Section */}
              <div className="p-3 md:p-6 flex flex-col flex-grow">
                <h3 className="text-sm md:text-2xl font-serif font-bold mb-1 md:mb-2 text-foreground">
                  {product.name}
                </h3>
                
                <p className="text-foreground/70 font-sans text-[10px] md:text-sm mb-3 md:mb-6 line-clamp-2 min-h-[30px] md:min-h-[40px]">
                  Kenyal, anti sobek, dan cocok untuk kukus/goreng.
                </p>

                <div className="mt-auto">
                  {/* Pricing */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 md:gap-3 mb-3 md:mb-6">
                    <span className="line-through text-gray-400 font-sans text-[10px] md:text-sm">
                      {formatPrice(originalPrice)}
                    </span>
                    <span className="text-accent font-bold text-sm md:text-xl font-sans">
                      {formatPrice(product.price)}
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => addItem(product)}
                    className="w-full bg-foreground hover:bg-foreground/90 text-background px-2 py-2 md:px-6 md:py-3 rounded-lg md:rounded-xl flex items-center justify-center gap-1.5 md:gap-2 font-sans font-semibold transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="text-xs md:text-base">Add</span>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
