import { useEffect, useState } from 'react';

interface PageLoaderProps {
  onDone: () => void;
}

export function PageLoader({ onDone }: PageLoaderProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 800);
    const doneTimer = setTimeout(onDone, 1250);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      style={{ transition: 'opacity 0.45s ease' }}
      className={`fixed inset-0 z-[100] bg-background-dark flex flex-col items-center justify-center ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <div className="flex flex-col items-center gap-5">
        <span className="text-4xl font-black text-white tracking-tighter loader-shimmer select-none">
          АБ
        </span>
        <div className="w-28 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full loader-bar" />
        </div>
      </div>
    </div>
  );
}
