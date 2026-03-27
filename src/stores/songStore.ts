import { useState, useCallback, useEffect } from 'react';
import type { Song, LibraryState } from '@/types';

// Sample songs data - in production, this could be fetched from an API
const sampleSongs: Song[] = [
  {
    id: '1',
    title: 'Sample Karaoke Song',
    artist: 'Demo Artist',
    cover: '/images/cover1.jpg',
    vocalSrc: '/songs/song-vocal.mp3',
    instrumentalSrc: '/songs/song-instrumental.mp3',
    lrcSrc: '/lyrics/song.lrc',
    duration: 180,
    genre: 'Pop',
    language: 'English',
  },
  {
    id: '2',
    title: 'Another Song',
    artist: 'Test Artist',
    cover: '/images/cover2.jpg',
    vocalSrc: '/songs/song2-vocal.mp3',
    instrumentalSrc: '/songs/song2-instrumental.mp3',
    lrcSrc: '/lyrics/song2.lrc',
    duration: 240,
    genre: 'Rock',
    language: 'English',
  },
];

interface UseSongStoreReturn {
  libraryState: LibraryState;
  currentSong: Song | null;
  setCurrentSong: (song: Song) => void;
  setSearchQuery: (query: string) => void;
  setSelectedGenre: (genre: string | null) => void;
  filteredSongs: Song[];
  genres: string[];
  refreshSongs: () => Promise<void>;
}

export function useSongStore(): UseSongStoreReturn {
  const [libraryState, setLibraryState] = useState<LibraryState>({
    songs: sampleSongs,
    searchQuery: '',
    selectedGenre: null,
    isLoading: false,
  });
  
  const [currentSong, setCurrentSong] = useState<Song | null>(null);

  // Get unique genres
  const genres = Array.from(new Set(libraryState.songs.map(song => song.genre).filter(Boolean))) as string[];

  // Filter songs based on search and genre
  const filteredSongs = libraryState.songs.filter(song => {
    const matchesSearch = !libraryState.searchQuery || 
      song.title.toLowerCase().includes(libraryState.searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(libraryState.searchQuery.toLowerCase());
    
    const matchesGenre = !libraryState.selectedGenre || song.genre === libraryState.selectedGenre;
    
    return matchesSearch && matchesGenre;
  });

  // Set search query
  const setSearchQuery = useCallback((query: string) => {
    setLibraryState(prev => ({ ...prev, searchQuery: query }));
  }, []);

  // Set selected genre
  const setSelectedGenre = useCallback((genre: string | null) => {
    setLibraryState(prev => ({ ...prev, selectedGenre: genre }));
  }, []);

  // Refresh songs from JSON file (for dynamic loading)
  const refreshSongs = useCallback(async () => {
    setLibraryState(prev => ({ ...prev, isLoading: true }));
    
    try {
      // Try to fetch songs.json if it exists
      const response = await fetch('/songs/songs.json');
      
      if (response.ok) {
        const songs = await response.json();
        setLibraryState(prev => ({ 
          ...prev, 
          songs: Array.isArray(songs) ? songs : sampleSongs,
          isLoading: false 
        }));
      } else {
        // Use sample songs if no JSON file
        setLibraryState(prev => ({ 
          ...prev, 
          songs: sampleSongs,
          isLoading: false 
        }));
      }
    } catch (error) {
      console.log('Using default songs');
      setLibraryState(prev => ({ 
        ...prev, 
        songs: sampleSongs,
        isLoading: false 
      }));
    }
  }, []);

  // Load songs on mount
  useEffect(() => {
    refreshSongs();
  }, [refreshSongs]);

  return {
    libraryState,
    currentSong,
    setCurrentSong,
    setSearchQuery,
    setSelectedGenre,
    filteredSongs,
    genres,
    refreshSongs,
  };
}
