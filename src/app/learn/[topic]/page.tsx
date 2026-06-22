'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import vocabularyData from '@/data/vocabulary.json';
import Flashcard from '@/components/Flashcard';
import Quiz from '@/components/Quiz';
import ProgressBar from '@/components/ProgressBar';

export default function LearnPage({ params }: { params: Promise<{ topic: string }> }) {
  const resolvedParams = use(params);
  const topicDecoded = decodeURIComponent(resolvedParams.topic);
  const router = useRouter();

  const [words, setWords] = useState<{ eng: string; vi: string; topic: string }[]>([]);
  const [phase, setPhase] = useState<'flashcard' | 'quiz' | 'done'>('flashcard');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get words for this topic
    const topicWords = vocabularyData.filter(w => w.topic === topicDecoded);
    if (topicWords.length === 0) {
      router.push('/');
      return;
    }

    // Basic "Daily 5 words" logic with localStorage
    const learnedKey = `learned_words_${topicDecoded}`;
    const saved = localStorage.getItem(learnedKey);
    const learnedWords: string[] = saved ? JSON.parse(saved) : [];

    // Find 5 words we haven't learned yet
    let availableWords = topicWords.filter(w => !learnedWords.includes(w.eng));
    
    // If all learned, just pick 5 random for practice or reset
    if (availableWords.length < 5) {
       // Reset or just use what's left + random
       availableWords = topicWords.sort(() => 0.5 - Math.random());
    }
    
    // Pick first 5
    const selected = availableWords.slice(0, 5);
    setWords(selected);
    setIsLoading(false);
  }, [topicDecoded, router]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-primary">Loading...</div>;
  }

  const handleNextWord = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(c => c + 1);
    } else {
      setPhase('quiz');
    }
  };

  const handleQuizComplete = () => {
    // Save to localStorage
    const learnedKey = `learned_words_${topicDecoded}`;
    const saved = localStorage.getItem(learnedKey);
    const learnedWords: string[] = saved ? JSON.parse(saved) : [];
    
    const newLearned = [...learnedWords, ...words.map(w => w.eng)];
    // deduplicate
    const uniqueLearned = Array.from(new Set(newLearned));
    localStorage.setItem(learnedKey, JSON.stringify(uniqueLearned));

    setPhase('done');
  };

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto flex flex-col">
      <header className="mb-8 flex items-center justify-between">
        <Link href="/" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back
        </Link>
        <h1 className="text-xl font-bold text-foreground capitalize bg-background px-4 py-2 rounded-full shadow-sm border border-border">
          {topicDecoded}
        </h1>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center w-full">
        {phase === 'flashcard' && (
          <div className="w-full">
            <ProgressBar current={currentIndex + 1} total={words.length} />
            <Flashcard 
              key={currentIndex} // forces re-render/animation reset
              word={words[currentIndex]} 
              onNext={handleNextWord} 
              isLast={currentIndex === words.length - 1}
            />
          </div>
        )}

        {phase === 'quiz' && (
          <div className="w-full">
            <Quiz 
              words={words} 
              onComplete={handleQuizComplete} 
            />
          </div>
        )}

        {phase === 'done' && (
          <div className="text-center animate-in zoom-in duration-500">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold text-primary mb-4">Great Job!</h2>
            <p className="text-lg text-muted-foreground mb-8">You have completed your 5 words for today.</p>
            <Link 
              href="/"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg hover:bg-primary/90 transition-transform transform hover:scale-105"
            >
              Learn Another Topic
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
