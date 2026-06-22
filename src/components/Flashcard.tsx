'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';

interface FlashcardProps {
  word: { eng: string; vi: string; topic: string };
  onNext: () => void;
  isLast: boolean;
}

export default function Flashcard({ word, onNext, isLast }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const playAudio = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleFlip = () => {
    if (!isFlipped) {
      playAudio(word.eng);
    }
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      <div 
        className="relative w-full min-h-[350px] sm:min-h-[400px] aspect-square sm:aspect-[4/3] cursor-pointer"
        onClick={handleFlip}
        style={{ perspective: '1000px' }}
      >
        <motion.div
          className="w-full h-full relative"
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front */}
          <div 
            className="absolute inset-0 w-full h-full bg-card border-2 border-primary/20 rounded-3xl shadow-xl flex flex-col items-center justify-center p-6 text-center"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <p className="text-sm text-muted-foreground mb-4 uppercase tracking-wider font-semibold">{word.topic}</p>
            <h2 className="text-4xl md:text-6xl font-bold text-primary mb-4 px-4">{word.eng}</h2>
            <p className="text-muted-foreground animate-pulse mt-8">Click to flip</p>
          </div>

          {/* Back */}
          <div 
            className="absolute inset-0 w-full h-full bg-primary text-primary-foreground rounded-3xl shadow-xl flex flex-col items-center justify-center p-6 text-center"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
             <button 
              onClick={(e) => { e.stopPropagation(); playAudio(word.eng); }}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 md:p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              aria-label="Play pronunciation"
            >
              <Volume2 className="w-6 h-6" />
            </button>
            <p className="text-sm text-primary-foreground/80 mb-4 uppercase tracking-wider font-semibold">Meaning</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 px-6">{word.vi}</h2>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isFlipped ? 1 : 0, y: isFlipped ? 0 : 20 }}
        className={`mt-10 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg hover:bg-primary/90 transition-all transform hover:scale-105 ${!isFlipped && 'pointer-events-none'}`}
        onClick={() => {
          setIsFlipped(false);
          setTimeout(onNext, 300);
        }}
      >
        {isLast ? "Start Quiz 🚀" : "Next Word ➔"}
      </motion.button>
    </div>
  );
}
