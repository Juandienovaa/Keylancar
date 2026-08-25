"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ShieldCheck, Target, TrendingUp, Users } from "lucide-react";

export default function FeaturesBento() {
  return (
    <section id="services" className="py-24 px-4 md:px-6 w-full max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Built for Professionals</h2>
        <p className="text-gray-500 mt-4 text-lg">Our vision and mission to elevate your B2B supply chain.</p>
      </div>

      <div className="grid grid-cols-3 grid-rows-2 gap-2 md:gap-4 h-[400px] md:h-[600px]">
        {/* Vision Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="col-span-2 row-span-1 rounded-2xl md:rounded-3xl overflow-hidden relative group"
        >
          <div className="absolute inset-0 bg-foreground/50 z-10 group-hover:bg-foreground/40 transition-colors duration-500"></div>
          <Image src="/assets/production_workflow.png" alt="Vision" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="relative z-20 h-full p-4 md:p-8 flex flex-col justify-end text-white">
            <Target className="w-6 h-6 md:w-10 md:h-10 mb-2 md:mb-4 text-secondary" />
            <h3 className="text-sm md:text-3xl font-bold mb-1 md:mb-2">Our Vision</h3>
            <p className="text-gray-200 text-[10px] md:text-base max-w-md line-clamp-3 md:line-clamp-none">To be the most trusted and reliable supplier of premium food wrappers, setting the standard for quality across the culinary industry.</p>
          </div>
        </motion.div>

        {/* Mission Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="col-span-1 row-span-1 bg-gray-100 rounded-2xl md:rounded-3xl p-4 md:p-8 flex flex-col relative overflow-hidden"
        >
          <ShieldCheck className="w-6 h-6 md:w-10 md:h-10 mb-2 md:mb-4 text-secondary" />
          <h3 className="text-sm md:text-3xl font-bold mb-1 md:mb-2">Mission</h3>
          <p className="text-gray-600 text-[10px] md:text-base line-clamp-4 md:line-clamp-none">Empowering businesses with fresh, consistent, and highly scalable food solutions that guarantee customer satisfaction.</p>
          <div className="absolute -bottom-10 -right-10 w-20 h-20 md:w-40 md:h-40 bg-accent/10 rounded-full blur-2xl md:blur-3xl"></div>
        </motion.div>

        {/* B2B Services */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="col-span-1 row-span-1 bg-foreground text-background rounded-2xl md:rounded-3xl p-4 md:p-8 flex flex-col justify-between"
        >
          <div>
            <Users className="w-6 h-6 md:w-10 md:h-10 mb-2 md:mb-4 text-secondary" />
            <h3 className="text-sm md:text-3xl font-bold mb-1 md:mb-2">B2B Partners</h3>
            <p className="text-gray-400 text-[10px] md:text-base line-clamp-3 md:line-clamp-none">Tailored solutions for restaurants, catering, and food distributors.</p>
          </div>
          <div className="mt-2 md:mt-8 border-t border-gray-700 pt-2 md:pt-4">
            <span className="text-[8px] md:text-sm font-bold tracking-widest text-accent uppercase">Join Us Today</span>
          </div>
        </motion.div>

        {/* Scalability Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="col-span-2 row-span-1 rounded-2xl md:rounded-3xl overflow-hidden relative group bg-gray-50 border border-gray-200 p-4 md:p-8 flex flex-col md:flex-row items-center gap-2 md:gap-8"
        >
          <div className="flex-1">
            <TrendingUp className="w-6 h-6 md:w-10 md:h-10 mb-2 md:mb-4 text-secondary" />
            <h3 className="text-sm md:text-3xl font-bold mb-1 md:mb-2">Unmatched Scalability</h3>
            <p className="text-gray-600 text-[10px] md:text-base line-clamp-3 md:line-clamp-none">Whether you need 100 or 100,000 wrappers, our high-tech production line ensures your order is delivered on time, every time, with zero compromise on quality.</p>
          </div>
          <div className="w-full h-20 md:h-48 relative rounded-xl md:rounded-2xl overflow-hidden shadow-inner hidden sm:block">
            <Image src="/assets/dimsum_wrapper.png" alt="Quality" fill className="object-cover" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
