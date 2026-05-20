import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-rose-gold/30 to-transparent" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl"
      >
        <p className="mb-6 font-elegant text-xl italic text-champagne/60">
          Some people become memories. Some become moments.
        </p>
        <h2 className="mb-8 font-serif text-4xl leading-tight text-white md:text-6xl">
          And some become <br />
          <span className="text-gradient font-bold italic">Unforgettable.</span>
        </h2>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 mb-12 flex justify-center"
        >
          <div className="h-2 w-2 rounded-full bg-rose-gold mx-1 animate-pulse" />
          <div className="h-2 w-2 rounded-full bg-champagne mx-1 animate-pulse [animation-delay:0.2s]" />
          <div className="h-2 w-2 rounded-full bg-rose-gold mx-1 animate-pulse [animation-delay:0.4s]" />
        </motion.div>

        <p className="font-serif text-2xl text-champagne">
          Happy Birthday, Anwesha 🌙
        </p>
      </motion.div>

      <div className="mt-32 border-t border-white/5 pt-12 w-full max-w-4xl opacity-40">
        <p className="font-elegant text-sm tracking-widest uppercase">
          Made specially for Anwesha's Radiant Journey
        </p>
        <p className="mt-2 text-[10px] font-sans">A Cinematic Birthday Experience</p>
      </div>
    </footer>
  );
}
