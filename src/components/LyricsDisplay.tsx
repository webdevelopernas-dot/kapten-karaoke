import React, { useRef, useEffect } from 'react';
import type { LyricLine } from '@/types';
import { cn } from '@/lib/utils';

interface LyricsDisplayProps {
  lines: LyricLine[];
  currentLineIndex: number;
  isLoading: boolean;
}

export const LyricsDisplay: React.FC<LyricsDisplayProps> = ({
  lines,
  currentLineIndex,
  isLoading,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Auto-scroll to current line
  useEffect(() => {
    if (currentLineIndex >= 0 && lineRefs.current[currentLineIndex]) {
      const lineElement = lineRefs.current[currentLineIndex];
      const containerElement = containerRef.current;
      
      if (lineElement && containerElement) {
        const containerRect = containerElement.getBoundingClientRect();
        const lineRect = lineElement.getBoundingClientRect();
        
        const scrollTop = lineElement.offsetTop - containerElement.offsetTop - containerRect.height / 2 + lineRect.height / 2;
        
        containerElement.scrollTo({
          top: scrollTop,
          behavior: 'smooth',
        });
      }
    }
  }, [currentLineIndex]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        No lyrics available
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="h-full overflow-y-auto scrollbar-hide py-8"
      style={{ scrollBehavior: 'smooth' }}
    >
      <div className="space-y-4">
        {lines.map((line, index) => {
          const isCurrent = index === currentLineIndex;
          const isPast = index < currentLineIndex;
          
          return (
            <div
              key={index}
              ref={el => { lineRefs.current[index] = el; }}
              className={cn(
                "text-center px-4 py-2 rounded-lg transition-all duration-300 transform",
                isCurrent 
                  ? "text-2xl md:text-3xl font-bold text-white scale-105 bg-gradient-to-r from-purple-600/30 to-pink-600/30 shadow-lg shadow-purple-500/20"
                  : isPast
                    ? "text-lg text-gray-500 opacity-60"
                    : "text-lg text-gray-400 opacity-80"
              )}
            >
              {line.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};
