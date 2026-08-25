"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const heroImages = [
  "/assets/cinematic_hero_bg.png",
  "/assets/hero_slide_2.png",
  "/assets/hero_slide_3.png",
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-[#121212]">
      <style>{`
        .hero-pagination {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .hero-pagination .swiper-pagination-bullet {
          width: 32px;
          height: 3px;
          border-radius: 0;
          background: rgba(255,255,255,0.3);
          opacity: 1;
          transition: all 0.3s ease;
          margin: 0 !important;
          cursor: pointer;
        }
        .hero-pagination .swiper-pagination-bullet:hover {
          background: rgba(255,255,255,0.6);
        }
        .hero-pagination .swiper-pagination-bullet-active {
          width: 48px;
          background: #F17623;
        }
        .hero-pagination .swiper-pagination-bullet-active:hover {
          background: #F17623;
        }
      `}</style>
      
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          pagination={{ 
            el: '.hero-pagination', 
            clickable: true,
          }}
          className="w-full h-full"
        >
          {heroImages.map((src, index) => (
            <SwiperSlide key={index}>
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${src}')` }}
              >
                {/* Dark left-to-right gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 min-h-screen flex flex-col items-start justify-center text-left px-6 md:px-12 lg:px-24 pointer-events-none break-words">
        
        <div className="flex flex-col items-start max-w-4xl pointer-events-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
            className="mb-6"
          >
            <span className="text-gray-300 font-sans text-xs font-bold tracking-[0.3em] uppercase">
              Est. 2024 • KayLancar Dimsum
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
            className="flex flex-col gap-2 w-full"
          >
            <span className="text-4xl md:text-6xl lg:text-8xl font-sans font-black text-white leading-[0.9] tracking-tighter uppercase drop-shadow-lg">
              PREMIUM QUALITY,
            </span>
            <span className="text-4xl md:text-6xl lg:text-7xl font-serif italic text-[#F17623] leading-[0.9] tracking-tight drop-shadow-lg pr-4">
              authentic taste.
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.7 }}
            className="mt-8 text-gray-300 font-sans font-semibold text-sm md:text-base tracking-[0.2em] uppercase max-w-xl leading-relaxed"
          >
            Penyedia kulit dimsum, gyoza, dan pangsit premium. 
            Dirancang khusus untuk kebutuhan profesional dan bisnis kuliner Anda.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.9 }}
            className="flex flex-wrap items-center gap-4 mt-10"
          >
            <Link href="#products" className="bg-[#F17623] hover:bg-[#D9651B] text-white font-sans font-semibold text-sm tracking-widest uppercase px-8 py-4 rounded-none transition-colors duration-300">
              Explore Products
            </Link>
            <Link href="#contact" className="border border-white hover:bg-white/10 text-white font-sans font-semibold text-sm tracking-widest uppercase px-8 py-4 rounded-none transition-all duration-300">
              Partner With Us
            </Link>
          </motion.div>
        </div>

        {/* Custom Pagination Container */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="absolute bottom-10 left-10 md:left-20 flex items-center gap-3 pointer-events-auto"
        >
          <div className="hero-pagination"></div>
        </motion.div>
      </div>
    </section>
  );
}
