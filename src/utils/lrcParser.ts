// LRC Lyrics Parser

import type { LyricLine } from '@/types';

/**
 * Parse LRC file content into array of lyric lines with timestamps
 */
export function parseLRC(content: string): LyricLine[] {
  const lines: LyricLine[] = [];
  const lineRegex = /^\[(\d{2}):(\d{2})\.(\d{2,3})\](.*)$/;
  
  const contentLines = content.split('\n');
  
  for (const line of contentLines) {
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;
    
    const match = trimmedLine.match(lineRegex);
    if (match) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const milliseconds = parseInt(match[3].padEnd(3, '0'), 10);
      const text = match[4].trim();
      
      const time = minutes * 60 + seconds + milliseconds / 1000;
      
      if (text) {
        lines.push({ time, text });
      }
    }
  }
  
  // Sort by time
  lines.sort((a, b) => a.time - b.time);
  
  return lines;
}

/**
 * Find the current lyric line index based on playback time
 */
export function findCurrentLineIndex(lines: LyricLine[], currentTime: number): number {
  if (lines.length === 0) return -1;
  
  // Binary search for better performance with large lyric files
  let left = 0;
  let right = lines.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (lines[mid].time <= currentTime) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return right;
}

/**
 * Format time in seconds to MM:SS display
 */
export function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Generate empty lyrics fallback
 */
export function generateEmptyLyrics(): LyricLine[] {
  return [
    { time: 0, text: '🎵 No lyrics available for this song 🎵' },
    { time: 999999, text: 'Enjoy the music!' }
  ];
}
