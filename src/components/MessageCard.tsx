import { Heart, Sparkles, Star } from 'lucide-react';

interface MessageCardProps {
  title: string;
  message: string;
  icon?: 'heart' | 'sparkles' | 'star';
  delay?: number;
}

const MessageCard = ({ title, message, icon = 'heart', delay = 0 }: MessageCardProps) => {
  const IconComponent = {
    heart: Heart,
    sparkles: Sparkles,
    star: Star,
  }[icon];

  return (
    <div 
      className="glass-card rounded-2xl p-6 hover:shadow-xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 animate-fade-in-up opacity-0"
      style={{ 
        animationDelay: `${delay}ms`,
        animationFillMode: 'forwards'
      }}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <IconComponent className="w-6 h-6 text-primary fill-primary/20" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground mb-2 font-serif">
            {title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MessageCard;
