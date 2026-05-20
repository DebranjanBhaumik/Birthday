import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleStart = () => {
    onStart();
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="start-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          onClick={handleStart}
          className="fixed inset-0 z-[99999] flex cursor-pointer items-center justify-center bg-gradient-to-b from-[#09090f] to-[#111827] px-6 select-none touch-manipulation"
        >
          <div className="overlay-content text-center max-w-full">
            <motion.h1 
              initial={{ opacity: 0.7 }}
              animate={{ 
                opacity: 1,
                textShadow: [
                  "0 0 10px rgba(255,255,255,0.4)",
                  "0 0 25px rgba(255,255,255,0.9)"
                ]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                repeatType: "mirror" 
              }}
              className="font-serif text-2xl tracking-[3px] text-white xs:text-3xl md:text-5xl px-4"
            >
              Tap To Begin ✨
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
