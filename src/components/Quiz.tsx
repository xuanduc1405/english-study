'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';

interface QuizProps {
  words: { eng: string; vi: string }[];
  onComplete: () => void;
}

export default function Quiz({ words, onComplete }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);

  const currentWord = words[currentIndex];
  const expectedLength = currentWord.eng.length;

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentIndex]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.toLowerCase().trim() === currentWord.eng.toLowerCase()) {
      setStatus('correct');
      setTimeout(() => {
        if (currentIndex < words.length - 1) {
          setCurrentIndex(c => c + 1);
          setInput('');
          setStatus('idle');
        } else {
          onComplete();
        }
      }, 1000);
    } else {
      setStatus('incorrect');
      setTimeout(() => setStatus('idle'), 1000);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-card p-8 rounded-3xl shadow-xl border border-border">
      <div className="text-center mb-8">
        <p className="text-sm text-muted-foreground uppercase font-semibold tracking-wider mb-2">Translate</p>
        <h2 className="text-3xl font-bold text-foreground">{currentWord.vi}</h2>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col items-center">
        <div className="relative mb-8 w-full">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={`w-full text-center text-3xl tracking-widest font-mono p-4 bg-background border-b-4 focus:outline-none transition-colors ${status === 'correct' ? 'border-green-500 text-green-600' :
                status === 'incorrect' ? 'border-red-500 text-red-600' :
                  'border-primary/50 focus:border-primary text-foreground'
              }`}
            placeholder={"_ ".repeat(expectedLength).trim()}
            maxLength={expectedLength + 5}
            autoComplete="off"
            spellCheck="false"
          />

          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {status === 'correct' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><CheckCircle2 className="w-8 h-8 text-green-500" /></motion.div>}
            {status === 'incorrect' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><XCircle className="w-8 h-8 text-red-500" /></motion.div>}
          </div>
        </div>

        <div className="flex justify-between w-full text-muted-foreground text-sm mb-8 px-2 font-medium">
          <span>{input.length} characters</span>
          <span>Target: {expectedLength} characters</span>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-md hover:bg-primary/90 transition-colors"
        >
          Check Answer
        </motion.button>
      </form>

      <div className="mt-8 flex gap-2 justify-center">
        {words.map((_, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-full transition-all duration-500 ${idx < currentIndex ? 'w-8 bg-green-500' : idx === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-muted'}`}
          />
        ))}
      </div>
    </div>
  );
}
