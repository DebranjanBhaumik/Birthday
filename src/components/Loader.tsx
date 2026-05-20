import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [text, setText] = useState("A Special Day Has Arrived...");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sequence = [
      { t: "Initializing Birthday Experience...", d: 1500 },
      { t: "Loading memories...", d: 1500 },
      { t: "Preparing surprise for Anwesha...", d: 1500 },
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < sequence.length) {
        setText(sequence[current].t);
        current++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 500);
      }
    }, 1500);

    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(p + 1, 100));
    }, 50);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-neutral-950 px-6 text-center"
    >
      <motion.h2
        key={text}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="font-elegant text-2xl tracking-widest text-champagne/80 md:text-3xl"
      >
        {text}
      </motion.h2>

      <div className="mt-12 w-full max-w-xs overflow-hidden rounded-full border border-white/10 bg-white/5 p-1">
        <motion.div
          className="h-1 rounded-full bg-gradient-to-r from-rose-gold to-champagne"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        className="mt-4 font-sans text-xs uppercase tracking-[0.3em] text-white"
      >
        {progress}% Completed
      </motion.p>
    </motion.div>
  );
}
