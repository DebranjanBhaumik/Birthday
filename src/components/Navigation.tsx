import { motion } from "motion/react";

interface NavigationProps {
  currentStep: number;
  totalSteps: number;
  onStepClick: (step: number) => void;
  isLoaderComplete: boolean;
}

export default function Navigation({ currentStep, totalSteps, onStepClick, isLoaderComplete }: NavigationProps) {
  if (!isLoaderComplete) return null;

  return (
    <nav className="fixed left-1/2 top-12 z-50 -translate-x-1/2 px-4 md:px-6">
      <div className="flex items-center gap-2 md:gap-4 rounded-full border border-white/10 bg-black/20 px-4 py-2 md:px-6 md:py-3 backdrop-blur-xl">
        {[...Array(totalSteps)].map((_, i) => (
          <button
            key={i}
            onClick={() => onStepClick(i)}
            className="group relative flex items-center justify-center p-3 md:p-2 touch-manipulation focus:outline-none"
            aria-label={`Go to section ${i + 1}`}
          >
            <div
              className={`h-1.5 transition-all duration-500 rounded-full ${
                currentStep === i 
                  ? "w-8 bg-rose-gold shadow-[0_0_10px_rgba(183,110,121,0.5)]" 
                  : "w-1.5 bg-white/20 md:hover:bg-white/40"
              }`}
            />
            {currentStep === i && (
              <motion.div
                layoutId="nav-glow"
                className="absolute -inset-1 rounded-full bg-rose-gold/10 blur-sm"
              />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
