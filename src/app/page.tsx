"use client";

import { useState } from "react";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Marquee from "@/components/Marquee";
import FeaturesBento from "@/components/FeaturesBento";
import Stats from "@/components/Stats";
import ProductGallery from "@/components/ProductGallery";
import Footer from "@/components/Footer";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      
      {!isLoading && (
        <main className="min-h-screen flex flex-col bg-background relative w-full overflow-x-hidden">
          <Navbar />
          <Hero />
          <About />
          <div className="relative z-10 bg-background w-full">
            <Marquee />
            <FeaturesBento />
            <Stats />
            <ProductGallery />
            <Footer />
          </div>
        </main>
      )}
    </>
  );
}
