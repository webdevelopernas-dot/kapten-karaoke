import { useRef, useCallback, useEffect, useState } from 'react';
import { Howl, Howler } from 'howler';
import type { Song, PlayerState } from '@/types';

interface UseAudioPlayerReturn {
  playerState: PlayerState;
  loadSong: (song: Song) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleVocal: () => void;
  setPitch: (pitch: number) => void;
  setTempo: (tempo: number) => void;
  cleanup: () => void;
}

const defaultPlayerState: PlayerState = {
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.8,
  isMuted: false,
  isVocal: true,
  pitch: 0,
  tempo: 1,
};

export function useAudioPlayer(): UseAudioPlayerReturn {
  const vocalHowlRef = useRef<Howl | null>(null);
  const instrumentalHowlRef = useRef<Howl | null>(null);
  const currentSongRef = useRef<Song | null>(null);
  const rafRef = useRef<number | null>(null);
  const seekTimeRef = useRef<number>(0);
  
  const [playerState, setPlayerState] = useState<PlayerState>(defaultPlayerState);

  // Update player state from current howl
  const updateState = useCallback(() => {
    const currentHowl = playerState.isVocal ? vocalHowlRef.current : instrumentalHowlRef.current;
    
    if (currentHowl) {
      const currentTime = currentHowl.seek() as number;
      const duration = currentHowl.duration() || 0;
      
      setPlayerState(prev => ({
        ...prev,
        currentTime,
        duration,
        isPlaying: currentHowl.playing(),
      }));
    }
    
    rafRef.current = requestAnimationFrame(updateState);
  }, [playerState.isVocal]);

  // Start RAF loop
  useEffect(() => {
    rafRef.current = requestAnimationFrame(updateState);
    
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateState]);

  // Load a new song
  const loadSong = useCallback((song: Song) => {
    // Cleanup existing howls
    if (vocalHowlRef.current) {
      vocalHowlRef.current.unload();
    }
    if (instrumentalHowlRef.current) {
      instrumentalHowlRef.current.unload();
    }
    
    currentSongRef.current = song;
    seekTimeRef.current = 0;
    
    // Create vocal howl
    vocalHowlRef.current = new Howl({
      src: [song.vocalSrc],
      html5: true,
      preload: true,
      volume: playerState.volume,
      onload: () => {
        setPlayerState(prev => ({
          ...prev,
          duration: vocalHowlRef.current?.duration() || 0,
        }));
      },
      onend: () => {
        setPlayerState(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
      },
      onloaderror: () => {
        console.error('Error loading vocal track');
      },
    });
    
    // Create instrumental howl
    instrumentalHowlRef.current = new Howl({
      src: [song.instrumentalSrc],
      html5: true,
      preload: true,
      volume: playerState.volume,
      onend: () => {
        setPlayerState(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
      },
      onloaderror: () => {
        console.error('Error loading instrumental track');
      },
    });
    
    setPlayerState(prev => ({
      ...prev,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
    }));
  }, [playerState.volume]);

  // Play current track
  const play = useCallback(() => {
    const currentHowl = playerState.isVocal ? vocalHowlRef.current : instrumentalHowlRef.current;
    
    if (currentHowl) {
      // Sync both tracks to same position
      const vocalHowl = vocalHowlRef.current;
      const instrumentalHowl = instrumentalHowlRef.current;
      
      if (vocalHowl && instrumentalHowl) {
        const seekTime = seekTimeRef.current || playerState.currentTime;
        vocalHowl.seek(seekTime);
        instrumentalHowl.seek(seekTime);
      }
      
      currentHowl.play();
      setPlayerState(prev => ({ ...prev, isPlaying: true }));
    }
  }, [playerState.isVocal, playerState.currentTime]);

  // Pause current track
  const pause = useCallback(() => {
    const vocalHowl = vocalHowlRef.current;
    const instrumentalHowl = instrumentalHowlRef.current;
    
    if (vocalHowl) vocalHowl.pause();
    if (instrumentalHowl) instrumentalHowl.pause();
    
    // Save current position for sync
    if (vocalHowl) {
      seekTimeRef.current = vocalHowl.seek() as number;
    }
    
    setPlayerState(prev => ({ ...prev, isPlaying: false }));
  }, []);

  // Toggle play/pause
  const togglePlay = useCallback(() => {
    if (playerState.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [playerState.isPlaying, play, pause]);

  // Seek to time
  const seek = useCallback((time: number) => {
    const vocalHowl = vocalHowlRef.current;
    const instrumentalHowl = instrumentalHowlRef.current;
    
    if (vocalHowl) vocalHowl.seek(time);
    if (instrumentalHowl) instrumentalHowl.seek(time);
    
    seekTimeRef.current = time;
    
    setPlayerState(prev => ({ ...prev, currentTime: time }));
  }, []);

  // Set volume
  const setVolume = useCallback((volume: number) => {
    const vocalHowl = vocalHowlRef.current;
    const instrumentalHowl = instrumentalHowlRef.current;
    
    const clampedVolume = Math.max(0, Math.min(1, volume));
    
    if (vocalHowl) vocalHowl.volume(clampedVolume);
    if (instrumentalHowl) instrumentalHowl.volume(clampedVolume);
    
    Howler.volume(clampedVolume);
    
    setPlayerState(prev => ({ 
      ...prev, 
      volume: clampedVolume,
      isMuted: clampedVolume === 0 
    }));
  }, []);

  // Toggle mute
  const toggleMute = useCallback(() => {
    const newMuted = !playerState.isMuted;
    const newVolume = newMuted ? 0 : 0.8;
    
    setVolume(newVolume);
    setPlayerState(prev => ({ ...prev, isMuted: newMuted }));
  }, [playerState.isMuted, setVolume]);

  // Toggle vocal/instrumental
  const toggleVocal = useCallback(() => {
    const wasPlaying = playerState.isPlaying;
    const currentTime = playerState.currentTime;
    
    // Pause both
    const vocalHowl = vocalHowlRef.current;
    const instrumentalHowl = instrumentalHowlRef.current;
    
    if (vocalHowl) vocalHowl.pause();
    if (instrumentalHowl) instrumentalHowl.pause();
    
    // Toggle state
    const newIsVocal = !playerState.isVocal;
    
    setPlayerState(prev => ({ 
      ...prev, 
      isVocal: newIsVocal,
    }));
    
    // Play new track from same position if was playing
    if (wasPlaying) {
      setTimeout(() => {
        const newHowl = newIsVocal ? vocalHowlRef.current : instrumentalHowlRef.current;
        if (newHowl) {
          newHowl.seek(currentTime);
          newHowl.play();
        }
      }, 50);
    }
  }, [playerState.isPlaying, playerState.currentTime, playerState.isVocal]);

  // Set pitch (using Howler rate - affects both pitch and tempo)
  const setPitch = useCallback((pitch: number) => {
    // pitch in semitones, convert to rate
    // rate = 2^(pitch/12)
    const rate = Math.pow(2, pitch / 12);
    
    const vocalHowl = vocalHowlRef.current;
    const instrumentalHowl = instrumentalHowlRef.current;
    
    if (vocalHowl) vocalHowl.rate(rate);
    if (instrumentalHowl) instrumentalHowl.rate(rate);
    
    setPlayerState(prev => ({ ...prev, pitch }));
  }, []);

  // Set tempo (using Howler rate)
  const setTempo = useCallback((tempo: number) => {
    const vocalHowl = vocalHowlRef.current;
    const instrumentalHowl = instrumentalHowlRef.current;
    
    if (vocalHowl) vocalHowl.rate(tempo);
    if (instrumentalHowl) instrumentalHowl.rate(tempo);
    
    setPlayerState(prev => ({ ...prev, tempo }));
  }, []);

  // Cleanup
  const cleanup = useCallback(() => {
    if (vocalHowlRef.current) {
      vocalHowlRef.current.unload();
    }
    if (instrumentalHowlRef.current) {
      instrumentalHowlRef.current.unload();
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
  }, []);

  return {
    playerState,
    loadSong,
    play,
    pause,
    togglePlay,
    seek,
    setVolume,
    toggleMute,
    toggleVocal,
    setPitch,
    setTempo,
    cleanup,
  };
}
