import { motion } from "motion/react";

export default function WishSection({ onNext }: { onNext: () => void }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="glass-card max-w-4xl p-12 text-center md:p-20"
      >
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-8 font-elegant text-3xl font-light italic text-rose-gold md:text-4xl">
            A Heartfelt Note...
          </h3>
          <p className="font-serif text-2xl leading-relaxed text-champagne/90 md:text-4xl">
            "Hey <span className="text-white">Anwesha</span>, on this beautiful day that celebrates your <span className="text-rose-gold">endless light</span>, may every dream you've quietly held onto start becoming your loudest reality. You deserve a life as beautiful as your smile."
          </p>
          <div className="mt-12 flex justify-center gap-2">
            <span className="h-px w-12 bg-rose-gold/30 self-center" />
            <p className="font-elegant text-2xl text-white">Happy Birthday! 🎂✨</p>
            <span className="h-px w-12 bg-rose-gold/30 self-center" />
          </div>

          <motion.button
            onClick={onNext}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-16 font-elegant text-sm uppercase tracking-[0.4em] text-champagne/40 hover:text-champagne transition-colors"
          >
            Continue Journey →
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
