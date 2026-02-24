import React from 'react';
import { X, Play, Trash2, GripVertical } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';

const QueuePanel: React.FC = () => {
  const { queue, isQueueOpen, toggleQueue, playSong, removeFromQueue, currentSong } = usePlayer();

  if (!isQueueOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={toggleQueue}
      />

      {/* Panel */}
      <div className="fixed top-0 right-0 h-full w-96 bg-card border-l border-border z-50 queue-panel flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold">Queue</h2>
          <button
            onClick={toggleQueue}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Now Playing */}
        {currentSong && (
          <div className="p-4 border-b border-border">
            <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3">Now Playing</h3>
            <div className="flex items-center gap-3 p-3 bg-gradient-naavix-soft rounded-xl">
              <img
                src={currentSong.cover}
                alt={currentSong.title}
                className="w-14 h-14 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold truncate text-primary">{currentSong.title}</h4>
                <p className="text-sm text-muted-foreground truncate">{currentSong.artist}</p>
              </div>
              <div className="flex items-end gap-0.5 h-6">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-1 rounded-full bg-primary animate-pulse"
                    style={{
                      height: `${20 + Math.random() * 80}%`,
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Queue List */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3">
            Up Next ({queue.length})
          </h3>
          {queue.length === 0 ? (
            <div className="text-center text-muted-foreground py-12">
              <p>Queue is empty</p>
              <p className="text-sm mt-1">Add songs to see them here</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {queue.map((song, index) => (
                <li
                  key={song.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors group cursor-pointer"
                  onClick={() => playSong(song)}
                >
                  <div className="text-muted-foreground group-hover:hidden">
                    <GripVertical className="w-4 h-4" />
                  </div>
                  <div className="hidden group-hover:flex items-center justify-center w-4">
                    <Play className="w-4 h-4 text-primary" />
                  </div>
                  <img
                    src={song.cover}
                    alt={song.title}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{song.title}</h4>
                    <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{song.duration}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromQueue(song.id);
                    }}
                    className="p-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
};

export default QueuePanel;
