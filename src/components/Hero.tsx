import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function Hero({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-4 font-elegant text-lg uppercase tracking-[0.5em] text-champagne/60"
        >
          Celebrating the Radiance of
        </motion.p>
        
        <div className="relative inline-block">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-serif text-6xl font-medium tracking-tight text-white md:text-8xl lg:text-9xl"
          >
            Anwesha <br className="md:hidden" />
            <span className="text-gradient">Ghosh</span>
          </motion.h1>
          
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 1.2, duration: 1.5 }}
            className="absolute -bottom-4 left-0 h-px bg-gradient-to-r from-transparent via-rose-gold to-transparent"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-16 flex flex-col items-center"
        >
          <div className="group relative">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 180, 270, 360],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 h-32 w-32 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full border border-rose-gold/30 blur-sm"
            />
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-rose-gold blur-3xl opacity-20"
            />
            <Sparkles className="relative h-16 w-16 text-champagne animate-pulse" />
          </div>
          
          <p className="mt-8 font-elegant text-2xl tracking-[0.2em] text-champagne/80">Every Second, A Masterpiece</p>
        </motion.div>

        <motion.button
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
          className="mt-20 group relative flex items-center gap-3 rounded-full border border-champagne/30 bg-white/5 px-10 py-5 font-elegant text-xl tracking-widest text-champagne backdrop-blur-md transition-colors hover:border-champagne/60 hover:bg-white/10"
        >
          Open Your Surprise
          <Sparkles className="h-5 w-5 text-champagne group-hover:animate-pulse" />
        </motion.button>
      </motion.div>

      {/* Decorative Orbs */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-1/4 right-[10%] h-32 w-32 rounded-full bg-rose-gold/10 blur-3xl" 
      />
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-1/4 left-[10%] h-48 w-48 rounded-full bg-champagne/5 blur-3xl" 
      />
    </section>
  );
}
