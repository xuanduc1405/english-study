export default function ProgressBar({ current, total }: { current: number; total: number }) {
  const percentage = Math.round((current / total) * 100);
  
  return (
    <div className="w-full max-w-md mx-auto mb-12">
      <div className="flex justify-between text-sm font-semibold text-muted-foreground mb-2 px-1">
        <span>Progress</span>
        <span>{current} / {total}</span>
      </div>
      <div className="h-3 w-full bg-muted rounded-full overflow-hidden shadow-inner">
        <div 
          className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
