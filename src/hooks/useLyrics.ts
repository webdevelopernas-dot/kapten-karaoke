import { useState, useCallback, useEffect } from 'react';
import type { LyricsState } from '@/types';
import { parseLRC, findCurrentLineIndex, generateEmptyLyrics } from '@/utils/lrcParser';

interface UseLyricsReturn {
  lyricsState: LyricsState;
  loadLyrics: (lrcSrc: string) => Promise<void>;
  getCurrentLineIndex: (currentTime: number) => number;
  resetLyrics: () => void;
}

const defaultLyricsState: LyricsState = {
  lines: [],
  currentLineIndex: -1,
  isLoading: false,
  error: null,
};

export function useLyrics(): UseLyricsReturn {
  const [lyricsState, setLyricsState] = useState<LyricsState>(defaultLyricsState);

  // Load lyrics from LRC file
  const loadLyrics = useCallback(async (lrcSrc: string) => {
    setLyricsState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      // Check if lrcSrc is empty or null
      if (!lrcSrc || lrcSrc === '') {
        setLyricsState({
          lines: generateEmptyLyrics(),
          currentLineIndex: 0,
          isLoading: false,
          error: null,
        });
        return;
      }
      
      const response = await fetch(lrcSrc);
      
      if (!response.ok) {
        // If LRC file not found, use empty lyrics
        setLyricsState({
          lines: generateEmptyLyrics(),
          currentLineIndex: 0,
          isLoading: false,
          error: null,
        });
        return;
      }
      
      const content = await response.text();
      
      if (!content || content.trim() === '') {
        setLyricsState({
          lines: generateEmptyLyrics(),
          currentLineIndex: 0,
          isLoading: false,
          error: null,
        });
        return;
      }
      
      const lines = parseLRC(content);
      
      setLyricsState({
        lines: lines.length > 0 ? lines : generateEmptyLyrics(),
        currentLineIndex: 0,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      console.error('Error loading lyrics:', error);
      setLyricsState({
        lines: generateEmptyLyrics(),
        currentLineIndex: 0,
        isLoading: false,
        error: null,
      });
    }
  }, []);

  // Get current line index based on playback time
  const getCurrentLineIndex = useCallback((currentTime: number): number => {
    return findCurrentLineIndex(lyricsState.lines, currentTime);
  }, [lyricsState.lines]);

  // Reset lyrics
  const resetLyrics = useCallback(() => {
    setLyricsState(defaultLyricsState);
  }, []);

  // Update current line index when time changes
  useEffect(() => {
    return () => {
      // Cleanup if needed
    };
  }, []);

  return {
    lyricsState,
    loadLyrics,
    getCurrentLineIndex,
    resetLyrics,
  };
}
