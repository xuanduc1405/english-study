'use client';

import { MessageCircle } from 'lucide-react';

export default function ChatBot() {
  return (
    <a 
      href="https://chatgpt.com"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 p-4 bg-primary text-primary-foreground rounded-full shadow-2xl hover:bg-primary/90 transition-transform transform hover:scale-105 z-40 flex items-center justify-center group"
      title="Ask ChatGPT"
    >
      <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
    </a>
  );
}
