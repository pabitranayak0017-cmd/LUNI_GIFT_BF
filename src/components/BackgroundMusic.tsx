import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface BackgroundMusicProps {
  autoPlay?: boolean;
}

const BackgroundMusic = ({ autoPlay = false }: BackgroundMusicProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(autoPlay);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Using a royalty-free romantic music URL - you can replace with your own
  const musicUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3';

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
    }
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handlePlayMusic = () => {
    setShowPrompt(false);
    if (audioRef.current) {
      audioRef.current.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  const handleSkipMusic = () => {
    setShowPrompt(false);
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src={musicUrl} type="audio/mpeg" />
      </audio>

      {/* Music prompt modal */}
      {showPrompt && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="glass-card-strong rounded-3xl p-8 max-w-sm mx-4 text-center animate-slide-in-scale">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Music className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2 font-serif">
              Play some music?
            </h3>
            <p className="text-muted-foreground mb-6">
              This surprise comes with a special soundtrack 🎵
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleSkipMusic}
                className="flex-1 py-3 px-4 rounded-xl border border-primary/20 text-foreground hover:bg-primary/5 transition-all duration-300"
              >
                Maybe later
              </button>
              <button
                onClick={handlePlayMusic}
                className="flex-1 py-3 px-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02]"
              >
                Play music 🎶
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating music control */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full glass-card-strong flex items-center justify-center text-primary hover:scale-110 transition-all duration-300 z-40 shadow-lg"
      >
        {isPlaying ? (
          <Volume2 className="w-6 h-6" />
        ) : (
          <VolumeX className="w-6 h-6" />
        )}
      </button>
    </>
  );
};

export default BackgroundMusic;
