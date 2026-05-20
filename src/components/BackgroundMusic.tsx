import { useEffect, useRef } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // 1. Create audio object
    const bgMusic = new Audio("https://files.catbox.moe/0x026t.mp3");
    audioRef.current = bgMusic;

    // 2. Configure
    bgMusic.loop = true;
    bgMusic.volume = 0;
    bgMusic.preload = "auto";

    // 5. Implement smooth fade-in
    const fadeInAudio = () => {
      if (fadeIntervalRef.current) return;
      
      let volume = 0;
      fadeIntervalRef.current = setInterval(() => {
        if (volume < 1.0) {
          volume = Math.min(1.0, volume + 0.02);
          bgMusic.volume = volume;
        } else {
          if (fadeIntervalRef.current) {
            clearInterval(fadeIntervalRef.current);
            fadeIntervalRef.current = null;
          }
        }
      }, 100);
    };

    const playWithFade = async () => {
      try {
        await bgMusic.play();
        fadeInAudio();
        removeListeners(); // Success, remove interaction listeners
      } catch (err) {
        // Autoplay blocked, listeners remain active
      }
    };

    // 4. Fallback logic: One-time listeners
    const handleInteraction = () => {
      playWithFade();
    };

    const removeListeners = () => {
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
    };

    // Add listeners to document as requested
    document.addEventListener("click", handleInteraction);
    document.addEventListener("touchstart", handleInteraction);
    document.addEventListener("keydown", handleInteraction);

    // 3. Attempt autoplay on page load
    if (document.readyState === "complete") {
      playWithFade();
    } else {
      window.addEventListener("load", playWithFade, { once: true });
    }

    return () => {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      removeListeners();
      window.removeEventListener("load", playWithFade);
      bgMusic.pause();
      bgMusic.src = "";
    };
  }, []);

  return null; // Completely invisible, no UI element
}
