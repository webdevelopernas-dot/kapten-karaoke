// Types for Kapten Karaoke

export interface LyricLine {
  time: number;
  text: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  vocalSrc: string;
  instrumentalSrc: string;
  lrcSrc: string;
  duration: number;
  genre?: string;
  language?: string;
}

export interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isVocal: boolean;
  pitch: number;
  tempo: number;
}

export interface LyricsState {
  lines: LyricLine[];
  currentLineIndex: number;
  isLoading: boolean;
  error: string | null;
}

export interface LibraryState {
  songs: Song[];
  searchQuery: string;
  selectedGenre: string | null;
  isLoading: boolean;
}
