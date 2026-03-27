import { useEffect, useState, useCallback } from 'react';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';
import { useLyrics } from '@/hooks/useLyrics';
import { useSongStore } from '@/stores/songStore';
import { LyricsDisplay } from '@/components/LyricsDisplay';
import { SongLibrary } from '@/components/SongLibrary';
import { ControlPanel } from '@/components/ControlPanel';
import { NowPlaying } from '@/components/NowPlaying';
import { Button } from '@/components/ui/button';
import { 
  Mic2, 
  Maximize2, 
  Minimize2, 
  Library,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import './App.css';

function App() {
  // Hooks
  const {
    playerState,
    loadSong,
    togglePlay,
    seek,
    setVolume,
    toggleMute,
    toggleVocal,
    setPitch,
    setTempo,
    cleanup,
  } = useAudioPlayer();

  const {
    lyricsState,
    loadLyrics,
    getCurrentLineIndex,
  } = useLyrics();

  const {
    libraryState,
    currentSong,
    setCurrentSong,
    setSearchQuery,
    setSelectedGenre,
    filteredSongs,
    genres,
  } = useSongStore();

  // UI State
  const [showLibrary, setShowLibrary] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showLyrics, setShowLyrics] = useState(true);

  // Current lyric line index
  const currentLineIndex = getCurrentLineIndex(playerState.currentTime);

  // Handle song selection
  const handleSongSelect = useCallback((song: typeof currentSong) => {
    if (!song) return;
    
    setCurrentSong(song);
    loadSong(song);
    loadLyrics(song.lrcSrc);
  }, [setCurrentSong, loadSong, loadLyrics]);

  // Toggle fullscreen
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(() => {
        console.log('Fullscreen not supported');
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  }, []);

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
              <Mic2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Kapten Karaoke
              </h1>
              <p className="text-xs text-gray-500">Sing Your Heart Out</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowLibrary(true)}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <Library className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Library</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFullscreen}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              {isFullscreen ? (
                <Minimize2 className="w-5 h-5" />
              ) : (
                <Maximize2 className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={cn(
        "pt-16 pb-[280px] transition-all duration-300",
        showAdvanced && "pb-[380px]"
      )}>
        <div className="h-[calc(100vh-16rem)] grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
          {/* Left: Now Playing */}
          <div className={cn(
            "relative bg-gray-900/50 rounded-2xl border border-gray-800 overflow-hidden transition-all",
            !showLyrics && "lg:col-span-2"
          )}>
            <NowPlaying 
              song={currentSong} 
              isPlaying={playerState.isPlaying} 
            />
            
            {/* Toggle Lyrics Button (desktop only) */}
            <button
              onClick={() => setShowLyrics(!showLyrics)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-gray-800/80 text-gray-400 hover:text-white hover:bg-gray-700 transition-all hidden lg:flex items-center gap-2"
            >
              {showLyrics ? (
                <>
                  <ChevronDown className="w-4 h-4" />
                  <span className="text-xs">Hide Lyrics</span>
                </>
              ) : (
                <>
                  <ChevronUp className="w-4 h-4" />
                  <span className="text-xs">Show Lyrics</span>
                </>
              )}
            </button>
          </div>

          {/* Right: Lyrics Display */}
          {showLyrics && (
            <div className="bg-gray-900/50 rounded-2xl border border-gray-800 overflow-hidden">
              <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <h3 className="font-semibold text-gray-300">Lyrics</h3>
                <span className="text-xs text-gray-500">
                  {currentLineIndex >= 0 ? `Line ${currentLineIndex + 1}/${lyricsState.lines.length}` : '—'}
                </span>
              </div>
              <div className="h-[calc(100%-3rem)]">
                <LyricsDisplay
                  lines={lyricsState.lines}
                  currentLineIndex={currentLineIndex}
                  isLoading={lyricsState.isLoading}
                />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Fixed Controls */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <ControlPanel
          isPlaying={playerState.isPlaying}
          currentTime={playerState.currentTime}
          duration={playerState.duration}
          volume={playerState.volume}
          isMuted={playerState.isMuted}
          isVocal={playerState.isVocal}
          pitch={playerState.pitch}
          tempo={playerState.tempo}
          onPlayPause={togglePlay}
          onSeek={seek}
          onVolumeChange={setVolume}
          onToggleMute={toggleMute}
          onToggleVocal={toggleVocal}
          onPitchChange={setPitch}
          onTempoChange={setTempo}
          onOpenLibrary={() => setShowLibrary(true)}
          showAdvanced={showAdvanced}
          onToggleAdvanced={() => setShowAdvanced(!showAdvanced)}
        />
      </div>

      {/* Song Library Modal */}
      <SongLibrary
        songs={filteredSongs}
        currentSong={currentSong}
        searchQuery={libraryState.searchQuery}
        selectedGenre={libraryState.selectedGenre}
        genres={genres}
        onSearchChange={setSearchQuery}
        onGenreSelect={setSelectedGenre}
        onSongSelect={handleSongSelect}
        isOpen={showLibrary}
        onClose={() => setShowLibrary(false)}
      />
    </div>
  );
}

export default App;
