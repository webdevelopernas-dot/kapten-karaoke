import React from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Mic2,
  Music,
  ListMusic,
  Settings2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatTime } from '@/utils/lrcParser';

interface ControlPanelProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isVocal: boolean;
  pitch: number;
  tempo: number;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
  onToggleVocal: () => void;
  onPitchChange: (pitch: number) => void;
  onTempoChange: (tempo: number) => void;
  onOpenLibrary: () => void;
  showAdvanced: boolean;
  onToggleAdvanced: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  isVocal,
  pitch,
  tempo,
  onPlayPause,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleVocal,
  onPitchChange,
  onTempoChange,
  onOpenLibrary,
  showAdvanced,
  onToggleAdvanced,
}) => {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bg-gray-900/95 backdrop-blur-lg border-t border-gray-800">
      {/* Progress Bar */}
      <div className="px-4 pt-3">
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 w-10 text-right">
            {formatTime(currentTime)}
          </span>
          <div className="flex-1 relative">
            <Slider
              value={[progress]}
              max={100}
              step={0.1}
              onValueChange={(value) => {
                const newTime = (value[0] / 100) * duration;
                onSeek(newTime);
              }}
              className="cursor-pointer"
            />
          </div>
          <span className="text-xs text-gray-400 w-10">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Main Controls */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: Volume & Library */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleMute}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </Button>
            <div className="w-20 hidden sm:block">
              <Slider
                value={[isMuted ? 0 : volume * 100]}
                max={100}
                step={1}
                onValueChange={(value) => onVolumeChange(value[0] / 100)}
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onOpenLibrary}
              className="text-gray-400 hover:text-white hover:bg-gray-800 ml-2"
            >
              <ListMusic className="w-5 h-5" />
            </Button>
          </div>

          {/* Center: Playback Controls */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onSeek(Math.max(0, currentTime - 10))}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <SkipBack className="w-5 h-5" />
            </Button>
            
            <Button
              onClick={onPlayPause}
              size="icon"
              className={cn(
                "w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-lg shadow-purple-500/30 transition-all hover:scale-105",
                isPlaying && "shadow-purple-500/50"
              )}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white ml-1" />
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onSeek(Math.min(duration, currentTime + 10))}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          {/* Right: Vocal Toggle & Advanced */}
          <div className="flex items-center gap-2">
            {/* Vocal/Instrumental Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleVocal}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-full transition-all",
                isVocal 
                  ? "bg-purple-600/30 text-purple-300 border border-purple-500/50" 
                  : "bg-gray-800 text-gray-400 border border-gray-700"
              )}
            >
              {isVocal ? (
                <>
                  <Mic2 className="w-4 h-4" />
                  <span className="text-xs hidden sm:inline">Vocals</span>
                </>
              ) : (
                <>
                  <Music className="w-4 h-4" />
                  <span className="text-xs hidden sm:inline">Minus One</span>
                </>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleAdvanced}
              className={cn(
                "text-gray-400 hover:text-white hover:bg-gray-800 transition-all",
                showAdvanced && "text-purple-400 bg-purple-600/20"
              )}
            >
              <Settings2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Advanced Controls */}
      {showAdvanced && (
        <div className="px-4 pb-4 border-t border-gray-800/50 pt-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Pitch Control */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">Pitch (Key)</span>
                <span className="text-xs text-purple-400">
                  {pitch > 0 ? `+${pitch}` : pitch} semitones
                </span>
              </div>
              <Slider
                value={[pitch + 12]}
                max={24}
                min={0}
                step={1}
                onValueChange={(value) => onPitchChange(value[0] - 12)}
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>-12</span>
                <span>0</span>
                <span>+12</span>
              </div>
            </div>

            {/* Tempo Control */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">Tempo (Speed)</span>
                <span className="text-xs text-purple-400">
                  {Math.round(tempo * 100)}%
                </span>
              </div>
              <Slider
                value={[tempo * 100]}
                max={150}
                min={50}
                step={5}
                onValueChange={(value) => onTempoChange(value[0] / 100)}
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>0.5x</span>
                <span>1.0x</span>
                <span>1.5x</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
