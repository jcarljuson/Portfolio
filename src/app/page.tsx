"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const fullText = "SYSTEM.UNDER_MAJOR_REDEVELOPMENT";

  const toggleAudio = () => {
    if (!isPlaying) {
      // Start Synth
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioCtxRef.current = ctx;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(55, ctx.currentTime); // Low bass drone (A1)
      
      // Add a subtle LFO for that "tech/sci-fi" pulsing feel
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.2, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(10, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 2); // Fade in
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      
      oscRef.current = osc;
      gainRef.current = gain;
      setIsPlaying(true);
    } else {
      // Stop Synth
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 1);
        setTimeout(() => {
          oscRef.current?.stop();
          audioCtxRef.current?.close();
        }, 1000);
      }
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white overflow-hidden relative font-mono selection:bg-neutral-800">
      
      {/* Audio Toggle Button */}
      <button 
        onClick={toggleAudio}
        className="absolute top-8 right-8 z-50 text-xs tracking-widest text-neutral-500 hover:text-white transition-colors uppercase border border-neutral-800 px-4 py-2 bg-black/50 backdrop-blur-sm"
      >
        [ SOUND : {isPlaying ? "ON" : "OFF"} ]
      </button>

      {/* Subtle tech grid background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, #333 1px, transparent 1px),
            linear-gradient(to bottom, #333 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="z-10 flex flex-col items-start w-full max-w-4xl px-8">
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center space-x-4 mb-4 text-neutral-500 text-sm">
            <span>[STATUS]</span>
            <span className="h-[1px] flex-1 bg-neutral-800"></span>
            <span>OFFLINE</span>
          </div>
          
          <h1 className="text-base md:text-lg font-semibold tracking-wider text-neutral-200">
            {text}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              className="inline-block w-[0.6em] h-[1em] bg-neutral-300 ml-2 align-middle"
            />
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 3 }}
          className="w-full"
        >
          <p className="text-xs text-neutral-500 max-w-lg mb-8 uppercase tracking-[0.2em] leading-relaxed">
            &gt; Initializing sequence...
            <br />
            &gt; Building architecture...
            <br />
            &gt; Stand by for deployment.
          </p>

          <div className="flex space-x-1">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ height: 4 }}
                animate={{ height: [4, 16, 4] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  delay: i * 0.1,
                  ease: "easeInOut"
                }}
                className="w-8 bg-neutral-800"
              />
            ))}
          </div>
        </motion.div>
        
      </div>
    </main>
  );
}
