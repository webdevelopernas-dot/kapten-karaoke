import React from 'react';
import type { Song } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, Music, Mic2, Disc } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SongLibraryProps {
  songs: Song[];
  currentSong: Song | null;
  searchQuery: string;
  selectedGenre: string | null;
  genres: string[];
  onSearchChange: (query: string) => void;
  onGenreSelect: (genre: string | null) => void;
  onSongSelect: (song: Song) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const SongLibrary: React.FC<SongLibraryProps> = ({
  songs,
  currentSong,
  searchQuery,
  selectedGenre,
  genres,
  onSearchChange,
  onGenreSelect,
  onSongSelect,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Disc className="w-6 h-6 text-purple-500" />
              Song Library
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              Close
            </Button>
          </div>
          
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search songs or artists..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-gray-900 border-gray-700 text-white placeholder:text-gray-500"
            />
          </div>
          
          {/* Genre Filters */}
          <div className="flex gap-2 flex-wrap">
            <Badge
              variant={selectedGenre === null ? 'default' : 'secondary'}
              className={cn(
                "cursor-pointer transition-all",
                selectedGenre === null 
                  ? "bg-purple-600 hover:bg-purple-700" 
                  : "bg-gray-800 hover:bg-gray-700 text-gray-300"
              )}
              onClick={() => onGenreSelect(null)}
            >
              All
            </Badge>
            {genres.map((genre) => (
              <Badge
                key={genre}
                variant={selectedGenre === genre ? 'default' : 'secondary'}
                className={cn(
                  "cursor-pointer transition-all",
                  selectedGenre === genre 
                    ? "bg-purple-600 hover:bg-purple-700" 
                    : "bg-gray-800 hover:bg-gray-700 text-gray-300"
                )}
                onClick={() => onGenreSelect(genre)}
              >
                {genre}
              </Badge>
            ))}
          </div>
        </div>
        
        {/* Song List */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {songs.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Music className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No songs found</p>
              </div>
            ) : (
              songs.map((song) => (
                <div
                  key={song.id}
                  onClick={() => {
                    onSongSelect(song);
                    onClose();
                  }}
                  className={cn(
                    "flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all",
                    currentSong?.id === song.id
                      ? "bg-purple-600/30 border border-purple-500/50"
                      : "bg-gray-900/50 border border-gray-800 hover:bg-gray-800 hover:border-gray-700"
                  )}
                >
                  {/* Cover Image */}
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {song.cover ? (
                      <img 
                        src={song.cover} 
                        alt={song.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <Music className="w-8 h-8 text-white/80" />
                    )}
                  </div>
                  
                  {/* Song Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className={cn(
                      "font-semibold truncate",
                      currentSong?.id === song.id ? "text-white" : "text-gray-200"
                    )}>
                      {song.title}
                    </h3>
                    <p className="text-sm text-gray-400 truncate">{song.artist}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {song.genre && (
                        <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-400">
                          {song.genre}
                        </Badge>
                      )}
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Mic2 className="w-3 h-3" />
                        Karaoke
                      </span>
                    </div>
                  </div>
                  
                  {/* Playing Indicator */}
                  {currentSong?.id === song.id && (
                    <div className="flex items-center gap-1">
                      <div className="w-1 h-4 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1 h-6 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1 h-4 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </ScrollArea>
        
        {/* Footer */}
        <div className="p-4 border-t border-gray-800 text-center text-sm text-gray-500">
          {songs.length} song{songs.length !== 1 ? 's' : ''} available
        </div>
      </div>
    </div>
  );
};
