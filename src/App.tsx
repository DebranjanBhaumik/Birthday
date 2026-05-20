/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import Loader from "./components/Loader";
import Background from "./components/Background";
import Hero from "./components/Hero";
import WishSection from "./components/WishSection";
import ReasonsGrid from "./components/ReasonsGrid";
import Stats from "./components/Stats";
import WishButton from "./components/WishButton";
import Footer from "./components/Footer";
import BackgroundMusic from "./components/BackgroundMusic";
import StartScreen from "./components/StartScreen";
import CursorTrail from "./components/CursorTrail";
import Navigation from "./components/Navigation";

const STEPS = ["arrival", "heart", "portrait", "milestones", "ritual", "legacy"];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isStarted, setIsStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || ('ontouchstart' in window) || navigator.maxTouchPoints > 0);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden selection:bg-rose-gold/30">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader onComplete={() => setIsLoading(false)} />
        ) : !isStarted ? (
          <StartScreen onStart={() => setIsStarted(true)} />
        ) : (
          <div className="h-full w-full">
            <Background />
            <CursorTrail />
            <BackgroundMusic />
            <Navigation 
              currentStep={currentStep} 
              totalSteps={STEPS.length} 
              onStepClick={setCurrentStep}
              isLoaderComplete={!isLoading}
            />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: isMobile ? 10 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isMobile ? -10 : -20 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="h-full w-full overflow-y-auto"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {currentStep === 0 && <Hero onOpen={nextStep} />}
                {currentStep === 1 && <WishSection onNext={nextStep} />}
                {currentStep === 2 && <ReasonsGrid onNext={nextStep} />}
                {currentStep === 3 && <Stats onNext={nextStep} />}
                {currentStep === 4 && <WishButton onNext={nextStep} />}
                {currentStep === 5 && <Footer />}
                
                {/* Global Back/Next helper for desktop / mobile card overlay */}
                {currentStep > 0 && currentStep < STEPS.length - 1 && (
                   <div className="pointer-events-none fixed bottom-6 left-6 right-6 md:bottom-12 md:left-12 md:right-12 z-40 flex justify-between">
                     <button 
                        onClick={prevStep}
                        className="pointer-events-auto font-elegant text-xs md:text-sm uppercase tracking-widest text-champagne/40 hover:text-champagne bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/5 md:border-none md:bg-transparent md:p-0"
                     >
                       ← Previous
                     </button>
                     <button 
                        onClick={nextStep}
                        className="pointer-events-auto font-elegant text-xs md:text-sm uppercase tracking-widest text-champagne/40 hover:text-champagne bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/5 md:border-none md:bg-transparent md:p-0"
                     >
                       Next Chapter →
                     </button>
                   </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>

      {/* Decorative vertical rails */}
      <div className="fixed left-8 top-1/2 -z-10 hidden -translate-y-1/2 flex-col items-center gap-12 lg:flex">
        <span className="h-24 w-px bg-gradient-to-t from-rose-gold/20 to-transparent" />
        <p className="font-elegant text-[10px] uppercase tracking-[0.8em] [writing-mode:vertical-rl] text-champagne/40">ANWESHA'S DAY</p>
        <span className="h-24 w-px bg-gradient-to-b from-rose-gold/20 to-transparent" />
      </div>

      <div className="fixed right-8 top-1/2 -z-10 hidden -translate-y-1/2 flex-col items-center gap-12 lg:flex">
        <span className="h-24 w-px bg-gradient-to-t from-rose-gold/20 to-transparent" />
        <p className="font-elegant text-[10px] uppercase tracking-[0.8em] [writing-mode:vertical-rl] text-champagne/40">INFINITE GRACE</p>
        <span className="h-24 w-px bg-gradient-to-b from-rose-gold/20 to-transparent" />
      </div>
    </div>
  );
}
