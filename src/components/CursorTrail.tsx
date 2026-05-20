import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
}

export default function CursorTrail() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [isEnabled, setIsEnabled] = useState(false);
  const nextId = useRef(0);

  useEffect(() => {
    const isTouchDevice = typeof window !== "undefined" && (
      'ontouchstart' in window || 
      navigator.maxTouchPoints > 0 || 
      window.innerWidth < 768
    );
    setIsEnabled(!isTouchDevice);

    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      const id = nextId.current++;
      const newSparkle = {
        id,
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 4 + 2,
      };
      
      setSparkles(prev => [...prev.slice(-15), newSparkle]);
      
      setTimeout(() => {
        setSparkles(prev => prev.filter(s => s.id !== id));
      }, 800);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!isEnabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]">
      <AnimatePresence>
        {sparkles.map(s => (
          <motion.div
            key={s.id}
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0, y: s.y + 20 }}
            exit={{ opacity: 0 }}
            className="absolute h-1 w-1 rounded-full bg-champagne"
            style={{ 
              left: s.x, 
              top: s.y,
              width: s.size,
              height: s.size,
              boxShadow: '0 0 10px #f7e7ce'
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
