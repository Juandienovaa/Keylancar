"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function CartDrawer() {
  const { isDrawerOpen, closeDrawer, items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const router = useRouter();

  const handleCheckout = () => {
    closeDrawer();
    router.push("/checkout");
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-background shadow-2xl z-[70] flex flex-col"
          >
            <div className="p-6 border-b border-foreground/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-foreground" />
                <h2 className="font-serif text-2xl text-foreground">Your Cart</h2>
              </div>
              <button 
                onClick={closeDrawer}
                className="p-2 hover:bg-foreground/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-foreground/50">
                  <ShoppingBag className="w-16 h-16 mb-4 opacity-20" />
                  <p className="font-sans text-lg">Your cart is empty.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center bg-white p-3 rounded-2xl border border-foreground/5 shadow-sm">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground font-sans">{item.name}</h3>
                        <p className="text-accent font-medium text-sm">
                          {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(item.price)}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-foreground/10 rounded-full px-2 py-1">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="text-foreground/70 hover:text-foreground"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="text-foreground/70 hover:text-foreground"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="p-1.5 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-foreground/10 bg-white">
              <div className="flex items-center justify-between mb-6">
                <span className="font-sans text-foreground/60">Total Amount</span>
                <span className="font-serif text-2xl font-bold text-foreground">
                  {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(getTotalPrice())}
                </span>
              </div>
              <button 
                disabled={items.length === 0}
                onClick={handleCheckout}
                className="w-full bg-accent hover:bg-accent-dark text-white py-4 rounded-full font-bold tracking-wide transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Proceed to Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
