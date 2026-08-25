"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
    duration: 2000
  });

  useEffect(() => {
    if (inView) {
      motionValue.set(value);
    }
  }, [inView, motionValue, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("en-US").format(Math.round(latest)) + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref} className="font-bold tabular-nums">0{suffix}</span>;
}

export default function Stats() {
  const stats = [
    { label: "B2B Partners", value: 100, suffix: "+" },
    { label: "Product Variants", value: 3, suffix: "+" },
    { label: "Halal & Fresh", value: 100, suffix: "%" },
  ];

  return (
    <section 
      className="relative py-24 w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/assets/dimsum_banner.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#2D2622]/80 z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="py-10 md:py-0 px-8 flex flex-col items-center justify-center text-center"
            >
              <div className="text-5xl md:text-7xl text-[#F8F5F0] tracking-tighter drop-shadow-md">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[#F8F5F0]/80 mt-4 font-medium uppercase tracking-widest text-sm drop-shadow-md">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
