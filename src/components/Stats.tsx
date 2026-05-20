import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useEffect, useState } from "react";

const stats = [
  { label: "Radiant Smiles", value: 10000, suffix: "+" },
  { label: "Beautiful Journeys", value: 365, suffix: "+" },
  { label: "Dreams Pursued", value: 999, suffix: "+" },
  { label: "Incredible Essence", value: 100, suffix: "%" },
];

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-4xl font-serif text-white md:text-6xl">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function Stats({ onNext }: { onNext: () => void }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  return (
    <section ref={containerRef} className="px-6 py-32 overflow-hidden min-h-screen flex flex-col justify-center">
      <motion.div style={{ scale }} className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-4 font-elegant text-lg tracking-widest text-champagne/60 uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-32 text-center">
           <motion.button
            onClick={onNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="font-elegant text-sm uppercase tracking-[0.4em] text-champagne/40 hover:text-champagne transition-colors"
          >
            The Sacred Ritual →
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-rose-gold/20 to-transparent"
        />
      </motion.div>
    </section>
  );
}
