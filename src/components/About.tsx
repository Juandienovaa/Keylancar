"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const storyData = [
  {
    titleSerif: "Dari hobi menjadi",
    titleSans: "BISNIS PROFESIONAL.",
    description: "Berawal dari sekadar pengisi waktu luang, Tuah KayLancar kini bertransformasi menjadi penyedia kulit dimsum premium yang mengutamakan kualitas.",
    image: "/assets/production_workflow.png",
    titleColor: "text-[#F4EBD0]"
  },
  {
    titleSerif: "Dedikasi kebersihan &",
    titleSans: "CITA RASA PREMIUM.",
    description: "Fasilitas modern untuk memastikan kulit pangsit dan gyoza diproduksi secara higienis, kenyal, dan dijamin anti sobek.",
    image: "/assets/dimsum_wrapper.png",
    titleColor: "text-[#F17623]"
  },
  {
    titleSerif: "Mitra terpercaya untuk",
    titleSans: "BISNIS KULINER ANDA.",
    description: "Fokus pada visi dan misi awal, kami berkomitmen menjadi pemasok utama yang membangun kolaborasi positif dengan berbagai restoran dan UMKM.",
    image: "/assets/gyoza_wrapper.png",
    titleColor: "text-[#308D42]"
  }
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const currentSlide = storyData[activeIndex];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#2D2622] text-background flex flex-col md:flex-row"
    >
      {/* Left side text */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-6 py-20 md:py-24 md:px-12 lg:px-24 z-10 bg-[#2D2622]/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none break-words">
        <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-6 font-sans">
          The Story
        </h2>

        <div className="relative h-[450px] md:h-[450px] w-full">
          <AnimatePresence>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col w-full"
            >
              <h3 className={`flex flex-col mb-8 w-full ${currentSlide.titleColor}`}>
                <span className="text-4xl md:text-6xl lg:text-7xl font-serif italic font-light tracking-wide mb-2 block break-words">
                  {currentSlide.titleSerif}
                </span>
                <span className="text-4xl md:text-6xl lg:text-8xl font-sans font-black tracking-tighter uppercase leading-[0.9] block break-words">
                  {currentSlide.titleSans}
                </span>
              </h3>
              
              <p className="text-gray-300 text-sm md:text-base font-sans font-semibold tracking-[0.2em] uppercase max-w-lg leading-relaxed break-words">
                {currentSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right side image carousel */}
      <div className="w-full md:w-1/2 h-[60vh] md:h-auto relative overflow-hidden bg-black/10">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="w-full h-full"
          style={
            {
              "--swiper-navigation-color": "rgba(255, 255, 255, 0.8)",
              "--swiper-pagination-color": "rgba(255, 255, 255, 0.8)",
              "--swiper-navigation-size": "24px",
            } as React.CSSProperties
          }
        >
          {storyData.map((slide, index) => (
            <SwiperSlide key={index} className="relative w-full h-full">
              <Image
                src={slide.image}
                alt={slide.titleSans}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-black/20" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
