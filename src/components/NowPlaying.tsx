import React from 'react';
import type { Song } from '@/types';
import { Music, User, Disc } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NowPlayingProps {
  song: Song | null;
  isPlaying: boolean;
}

export const NowPlaying: React.FC<NowPlayingProps> = ({ song, isPlaying }) => {
  if (!song) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6">
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center mb-6">
          <Music className="w-20 h-20 text-gray-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-400">No song selected</h2>
        <p className="text-sm text-gray-500 mt-2">Choose a song from the library</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full p-6">
      {/* Album Art */}
      <div className={cn(
        "relative w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden mb-6 shadow-2xl transition-all duration-500",
        isPlaying && "shadow-purple-500/30 scale-105"
      )}>
        {song.cover ? (
          <img 
            src={song.cover} 
            alt={song.title}
            className={cn(
              "w-full h-full object-cover transition-all duration-700",
              isPlaying && "scale-110"
            )}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
            <Disc className={cn(
              "w-24 h-24 text-white/80 transition-all duration-700",
              isPlaying && "animate-spin"
            )} style={{ animationDuration: '3s' }} />
          </div>
        )}
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Playing indicator */}
        {isPlaying && (
          <div className="absolute bottom-4 right-4 flex items-center gap-1">
            <div className="w-1 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-1 h-6 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-1 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </div>

      {/* Song Info */}
      <div className="text-center">
        <h2 className={cn(
          "text-2xl md:text-3xl font-bold text-white mb-2 transition-all",
          isPlaying && "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
        )}>
          {song.title}
        </h2>
        <div className="flex items-center justify-center gap-2 text-gray-400">
          <User className="w-4 h-4" />
          <span className="text-lg">{song.artist}</span>
        </div>
        {song.genre && (
          <span className="inline-block mt-3 px-3 py-1 rounded-full bg-gray-800 text-sm text-gray-400">
            {song.genre}
          </span>
        )}
      </div>
    </div>
  );
};
