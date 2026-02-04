import { useState } from 'react';
import { Heart, Lock, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface PasswordScreenProps {
  onUnlock: () => void;
}

const PasswordScreen = ({ onUnlock }: PasswordScreenProps) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const correctPassword = '2122022'; // Your special date

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password.toLowerCase() === correctPassword) {
      onUnlock();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center romantic-gradient overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-20 animate-float opacity-60">
        <Heart className="w-12 h-12 text-primary fill-primary/30" />
      </div>
      <div className="absolute bottom-32 right-20 animate-float delay-300 opacity-60">
        <Heart className="w-8 h-8 text-rose-400 fill-rose-300/30" />
      </div>
      <div className="absolute top-40 right-32 animate-float delay-500 opacity-50">
        <Sparkles className="w-10 h-10 text-lavender-400" style={{ color: 'hsl(280 45% 70%)' }} />
      </div>
      <div className="absolute bottom-40 left-32 animate-float delay-700 opacity-50">
        <Heart className="w-6 h-6 text-primary/60 fill-primary/20" />
      </div>

      {/* Main card */}
      <div 
        className={`glass-card-strong rounded-3xl p-10 max-w-md w-full mx-4 text-center transform transition-all duration-300 ${
          shake ? 'animate-[shake_0.5s_ease-in-out]' : ''
        }`}
        style={{
          animation: shake ? 'shake 0.5s ease-in-out' : undefined,
        }}
      >
        <style>{`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-10px); }
            40% { transform: translateX(10px); }
            60% { transform: translateX(-10px); }
            80% { transform: translateX(10px); }
          }
        `}</style>
        
        <div className="mb-8 animate-slide-in-scale">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
            <Lock className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            A Special Surprise
          </h1>
          <p className="text-muted-foreground">
            Enter the secret password to unlock 💝
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative animate-fade-in-up delay-200 opacity-0" style={{ animationFillMode: 'forwards' }}>
            <Input
              type="password"
              placeholder="Enter password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`h-14 text-center text-lg rounded-2xl border-2 bg-white/50 backdrop-blur-sm transition-all duration-300 ${
                error 
                  ? 'border-destructive focus:border-destructive' 
                  : 'border-primary/20 focus:border-primary'
              }`}
            />
            {error && (
              <p className="absolute -bottom-6 left-0 right-0 text-sm text-destructive animate-fade-in">
                Oops! That's not quite right 💔
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full h-14 text-lg rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] animate-fade-in-up delay-300 opacity-0"
            style={{ animationFillMode: 'forwards' }}
          >
            <Heart className="w-5 h-5 mr-2 animate-pulse-soft" />
            Unlock My Surprise
          </Button>
        </form>

        <p className="mt-8 text-sm text-muted-foreground animate-fade-in-up delay-500 opacity-0" style={{ animationFillMode: 'forwards' }}>
          Hint: Our first photo clicked date 📸🤫
        </p>
      </div>
    </div>
  );
};

export default PasswordScreen;
