import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Star, Heart, Sun, Moon, Sparkles, Wand2, Music, Coffee, Book, Cloud, Camera, Gift, Zap, Smile, Gem, Flame, Globe, Anchor, Compass, PenTool } from "lucide-react";

const reasons = [
  { text: "“It’s honestly impressive how someone can overthink the simplest things and still walk around like they own the atmosphere.”", icon: Cloud, span: "lg:col-span-7", shade: "from-rose-gold/20" },
  { text: "“You somehow manage to look completely confident while internally arguing with invisible scenarios.”", icon: Sparkles, span: "lg:col-span-5", shade: "from-champagne/20" },
  { text: "“There’s a very specific type of chaos in pretending not to care while clearly caring a lot.”", icon: Flame, span: "lg:col-span-4", shade: "from-blush/20" },
  { text: "“You have the rare ability to make ordinary places feel strangely memorable.”", icon: Globe, span: "lg:col-span-5", shade: "from-white/10" },
  { text: "“I still can’t decide whether your confidence is real or just an extremely committed performance.”", icon: Wand2, span: "lg:col-span-3", shade: "from-rose-gold/10" },
  { text: "“You somehow turned random conversations and pointless routes into oddly replayable memories.”", icon: Compass, span: "lg:col-span-6", shade: "from-champagne/30" },
  { text: "“Your logic is occasionally questionable, but unfortunately your presence distracts from that.”", icon: Zap, span: "lg:col-span-6", shade: "from-blush/10" },
  { text: "“There’s something impressive about being emotionally dramatic and emotionally unreadable at the same time.”", icon: Music, span: "lg:col-span-12", shade: "from-white/5" },
  { text: "“It’s interesting how someone can look composed while clearly having at least seventeen thoughts fighting simultaneously.”", icon: Book, span: "lg:col-span-6", shade: "from-rose-gold/15" },
  { text: "“The dangerous thing about your personality is that it takes time to decode properly.”", icon: Gem, span: "lg:col-span-6", shade: "from-champagne/20" },
];

export default function ReasonsGrid({ onNext }: { onNext: () => void }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || ('ontouchstart' in window) || navigator.maxTouchPoints > 0);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section className="px-4 md:px-6 py-20 md:py-32 bg-black/40 min-h-screen flex flex-col justify-center">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-14 md:mb-20 text-center"
        >
          <h2 className="font-serif text-4xl text-white md:text-7xl font-light italic">
            Portrait of <span className="text-gradient font-bold underline decoration-rose-gold/30 underline-offset-8">a Soul</span>
          </h2>
          <p className="mt-6 font-elegant text-base md:text-lg text-champagne/60 uppercase tracking-[0.4em]">Individual shades of your brilliance</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-12 auto-rows-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, filter: isMobile ? "none" : "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: isMobile ? "none" : "blur(0px)" }}
              transition={{ delay: isMobile ? 0 : i * 0.05, duration: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={isMobile ? undefined : { y: -5, scale: 1.01 }}
              className={`${reason.span} group relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-sm p-6 md:p-10 flex flex-col transition-all duration-500 hover:border-rose-gold/40 hover:bg-white/10 shadow-2xl min-h-[180px] md:min-h-[220px]`}
              style={{ willChange: "transform" }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${reason.shade} to-transparent opacity-20 md:opacity-30 group-hover:opacity-100 transition-opacity duration-700`} />
              
              {/* Shimmer effect - skip for mobile devices to keep CPU load low */}
              {!isMobile && (
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12" />
              )}

              <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 md:h-12 md:h-12 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 group-hover:border-rose-gold/30 transition-colors">
                    <reason.icon className="h-5 w-5 md:h-6 md:w-6 text-rose-gold/80" />
                  </div>
                  <Star className="h-3 w-3 md:h-4 md:w-4 text-champagne/20 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-pulse" />
                </div>
                
                <div>
                  <p className="font-elegant text-[10px] uppercase tracking-[0.3em] text-champagne/40 mb-2 md:mb-4">Shade No. {(i + 1).toString().padStart(2, '0')}</p>
                  <p className="font-serif text-base md:text-xl lg:text-2xl text-white/90 leading-relaxed italic">
                    {reason.text}
                  </p>
                </div>
              </div>

              {/* Decorative corner element */}
              <div className="absolute -bottom-2 -right-2 h-12 w-12 rounded-full bg-rose-gold/5 blur-xl group-hover:bg-rose-gold/20 transition-all" />
            </motion.div>
          ))}
        </div>

        <div className="mt-20 md:mt-32 text-center">
          <motion.button
            onClick={onNext}
            whileHover={isMobile ? undefined : { scale: 1.05, letterSpacing: "0.5em" }}
            whileTap={{ scale: 0.95 }}
            className="group font-elegant text-sm uppercase tracking-[0.4em] text-champagne/40 hover:text-champagne transition-all flex items-center gap-4 mx-auto"
          >
            <span className="h-px w-8 bg-rose-gold/30 group-hover:w-12 transition-all" />
            Explore Milestones
            <span className="h-px w-8 bg-rose-gold/30 group-hover:w-12 transition-all" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
