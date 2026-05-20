import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function Background() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || ('ontouchstart' in window) || navigator.maxTouchPoints > 0);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const bokehCount = isMobile ? 6 : 15;
  const petalCount = isMobile ? 8 : 20;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Background Gradients */}
      <div className="absolute top-0 -left-1/4 h-[1000px] w-[1000px] rounded-full bg-rose-gold/10 blur-[120px]" />
      <div className="absolute bottom-0 -right-1/4 h-[800px] w-[800px] rounded-full bg-champagne/5 blur-[100px]" />
      
      {/* Animated Bokeh Bubbles */}
      {[...Array(bokehCount)].map((_, i) => (
        <motion.div
          key={`bokeh-${i}`}
          className="absolute rounded-full bg-white/5 blur-xl"
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            scale: Math.random() * 0.5 + 0.5,
            opacity: Math.random() * 0.2 + 0.1,
          }}
          animate={{
            y: [null, "-20%", "20%"],
            x: [null, "5%", "-5%"],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            width: Math.random() * 150 + 50 + "px",
            height: Math.random() * 150 + 50 + "px",
            willChange: "transform",
          }}
        />
      ))}

      {/* Floating Petals/Particles */}
      {[...Array(petalCount)].map((_, i) => (
        <motion.div
          key={`petal-${i}`}
          className="absolute text-rose-gold/20"
          initial={{
            x: Math.random() * 100 + "vw",
            y: -100,
            rotate: 0,
          }}
          animate={{
            y: "110vh",
            x: [null, `${(Math.random() - 0.5) * 200}px`],
            rotate: 360,
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
          style={{
            willChange: "transform",
          }}
        >
          <div className="h-4 w-4 rounded-full bg-rose-gold/10 blur-[2px]" />
        </motion.div>
      ))}

      {/* Stars in distance - optimized dynamic grid */}
      <div 
        className="absolute inset-0 opacity-20 md:opacity-30"
        style={{
          backgroundImage: `radial-gradient(1px 1px at ${Math.random()*100}% ${Math.random()*100}%, white, transparent)`,
          backgroundSize: '100px 100px'
        }}
      />
    </div>
  );
}
