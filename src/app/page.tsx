import Link from 'next/link';

const TOPICS = [
  { id: 'fruit', name: 'Fruits 🍎' },
  { id: 'animal', name: 'Animals 🐶' },
  { id: 'school', name: 'School 🏫' },
  { id: 'object in house', name: 'House Objects 🛋️' },
  { id: 'clothes', name: 'Clothes 👕' },
];

export default function Home() {
  return (
    <main className="min-h-screen p-8 flex flex-col items-center justify-center max-w-2xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">English Mastery</h1>
        <p className="text-lg text-muted-foreground">30-day challenge: 5 new words every day!</p>
      </div>

      <div className="w-full bg-card p-6 rounded-2xl shadow-xl border border-border">
        <h2 className="text-2xl font-semibold mb-6 text-foreground">Select a Topic to Start</h2>
        <div className="grid gap-4">
          {TOPICS.map((topic) => (
            <Link 
              key={topic.id} 
              href={`/learn/${encodeURIComponent(topic.id)}`}
              className="group flex items-center justify-between p-4 rounded-xl bg-background hover:bg-primary hover:text-primary-foreground border border-border transition-all duration-300 transform hover:-translate-y-1 shadow-sm hover:shadow-md"
            >
              <span className="text-xl font-medium capitalize">{topic.name}</span>
              <span className="text-muted-foreground group-hover:text-primary-foreground/80 transition-colors">
                Start Learning →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
