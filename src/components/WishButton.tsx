import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import confetti from "canvas-confetti";
import { FlameKindling } from "lucide-react";

export default function WishButton({ onNext }: { onNext: () => void }) {
  const [lit, setLit] = useState(true);
  const [blown, setBlown] = useState(false);

  const handleBlow = () => {
    if (!lit) return;
    setLit(false);
    setBlown(true);
    
    // Confetti burst
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    // Auto progress after a delay if user doesn't click
  };

  return (
    <section className="flex flex-col items-center justify-center px-6 py-32 text-center min-h-screen">
      <div className="relative mb-12 h-40 w-40 flex items-center justify-center">
        <AnimatePresence>
          {lit && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ 
                scale: 1,
                y: [0, -10, 0],
                rotate: [-2, 2, -2]
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ 
                animate: { duration: 2, repeat: Infinity },
                scale: { duration: 0.5 }
              }}
              className="absolute"
            >
              <div className="relative">
                <div className="h-16 w-12 rounded-full bg-gradient-to-t from-orange-500 via-yellow-400 to-transparent blur-[8px]" />
                <div className="absolute top-2 left-3 h-10 w-6 rounded-full bg-white/40 blur-[4px]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="absolute bottom-0 h-24 w-6 rounded-t-lg bg-gradient-to-b from-champagne via-rose-gold to-rose-gold shadow-lg" />
        <div className="absolute bottom-[-10px] h-4 w-32 rounded-full bg-black/20 blur-md" />
      </div>

      <h3 className="mb-8 font-elegant text-3xl text-champagne italic">Close your eyes and...</h3>
      
      <motion.button
        onClick={handleBlow}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        disabled={!lit}
        className={`group relative overflow-hidden rounded-full px-12 py-6 font-elegant text-2xl tracking-[0.2em] transition-all
          ${lit 
            ? "border-2 border-rose-gold bg-transparent text-rose-gold hover:bg-rose-gold hover:text-white" 
            : "border-2 border-neutral-800 bg-neutral-900 text-neutral-500 cursor-default"
          }`}
      >
        <div className="flex items-center gap-3">
          {lit ? "MAKE A WISH" : "WISH MADE"}
          <FlameKindling className={`h-6 w-6 ${lit ? "group-hover:animate-bounce" : ""}`} />
        </div>
        
        {blown && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.5, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />
        )}
      </motion.button>

      <AnimatePresence>
        {blown && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <p className="mt-8 font-sans text-sm uppercase tracking-widest text-champagne/40">
              May all your dreams manifest...
            </p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              onClick={onNext}
              className="mt-12 font-elegant text-sm uppercase tracking-[0.4em] text-champagne/40 hover:text-champagne transition-colors"
            >
              The Final Word →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
