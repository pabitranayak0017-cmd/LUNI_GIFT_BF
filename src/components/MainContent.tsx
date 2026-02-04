import { useState } from 'react';
import { Heart, Sparkles, Star, Gift, Calendar, Camera } from 'lucide-react';
import TypingText from './TypingText';
import PhotoGallery from './PhotoGallery';
import MessageCard from './MessageCard';
import FloatingHearts from './FloatingHearts';
import BackgroundMusic from './BackgroundMusic';

// Import gallery images
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import gallery5 from '@/assets/gallery-5.jpg';
import gallery6 from '@/assets/gallery-6.jpg';
import gallery7 from '@/assets/gallery-7.jpg';
import gallery8 from '@/assets/gallery-8.jpg';
import giftPhoto from '@/assets/gift-photo.jpg';
import giftPhoto2 from '@/assets/gift-photo-2.jpg';

// Gallery photos with captions
const photos = [
  {
    url: gallery1,
    caption: 'Every moment with you is a beautiful memory 💕',
  },
  {
    url: gallery2,
    caption: 'Adventures are better with you by my side ✨',
  },
  {
    url: gallery3,
    caption: 'Your smile lights up my whole world 🌟',
  },
  {
    url: gallery4,
    caption: 'Grateful for every laugh we share 💝',
  },
  {
    url: gallery5,
    caption: 'Together we create the best memories 💖',
  },
  {
    url: gallery6,
    caption: 'Food tastes better with you 🍽️💕',
  },
  {
    url: gallery7,
    caption: 'Style and sass together 😎✨',
  },
  {
    url: gallery8,
    caption: 'My favorite person in the world 💝',
  },
];

const messages = [
  {
    title: 'To My Dearest Luni',
    message: "You are the kind of friend everyone wishes they had. Your kindness, your laughter, and your beautiful soul make every day brighter. I'm so grateful the universe brought us together.",
    icon: 'heart' as const,
  },
  {
    title: 'You Inspire Me',
    message: "The way you handle life with grace and strength inspires me every single day. You teach me to be a better person just by being you. Never forget how amazing you are.",
    icon: 'sparkles' as const,
  },
  {
    title: 'Our Memories',
    message: "From our silly inside jokes to our deep midnight conversations, every memory with you is a treasure I hold close to my heart. Here's to making a million more!",
    icon: 'star' as const,
  },
  {
    title: 'Forever Grateful',
    message: "Thank you for being my person - the one who understands me without words, supports me without judgment, and loves me unconditionally. You mean the world to me. 💕",
    icon: 'heart' as const,
  },
];

// Gift section shayari
const giftShayari = [
  {
    photo: giftPhoto,
    shayari: "तेरी हंसी में छुपी है मेरी जन्नत,\nतू है तो सब कुछ है, तू नहीं तो कुछ भी नहीं।",
    translation: "My paradise is hidden in your smile, You are everything to me. 💕",
  },
  {
    photo: giftPhoto2,
    shayari: "दोस्ती में तेरी है वो बात,\nजो किसी में नहीं, बस तुझमें है।",
    translation: "There's something special in our friendship that no one else has. 💝",
  },
];

const MainContent = () => {
  const [showContent, setShowContent] = useState(false);
  const [openedGifts, setOpenedGifts] = useState<number[]>([]);

  const toggleGift = (index: number) => {
    if (openedGifts.includes(index)) {
      setOpenedGifts(openedGifts.filter(i => i !== index));
    } else {
      setOpenedGifts([...openedGifts, index]);
    }
  };

  return (
    <div className="min-h-screen romantic-gradient relative overflow-hidden">
      <FloatingHearts />
      <BackgroundMusic autoPlay={true} />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-3xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8 animate-fade-in">
            <Gift className="w-4 h-4" />
            <span className="text-sm font-medium">A Special Gift For You, Luni 💕</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground leading-tight animate-fade-in-up delay-200 opacity-0" style={{ animationFillMode: 'forwards' }}>
            <TypingText 
              text="Hey Luni," 
              speed={80} 
              delay={500}
              onComplete={() => setTimeout(() => setShowContent(true), 500)}
            />
          </h1>
          
          {showContent && (
            <>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in-up opacity-0" style={{ animationFillMode: 'forwards' }}>
                I made this just for you, because you deserve to know how special you are 💝
              </p>
              
              <div className="flex items-center justify-center gap-2 text-primary animate-fade-in-up delay-300 opacity-0" style={{ animationFillMode: 'forwards' }}>
                <Heart className="w-5 h-5 fill-current animate-pulse-soft" />
                <span className="text-lg">Scroll down to explore</span>
                <Heart className="w-5 h-5 fill-current animate-pulse-soft" />
              </div>
            </>
          )}
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 md:left-20 animate-float opacity-40">
          <Sparkles className="w-8 md:w-12 h-8 md:h-12" style={{ color: 'hsl(280 45% 70%)' }} />
        </div>
        <div className="absolute bottom-32 right-10 md:right-20 animate-float delay-500 opacity-40">
          <Star className="w-6 md:w-10 h-6 md:h-10 text-primary fill-primary/30" />
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <Camera className="w-6 h-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground animate-fade-in-up opacity-0" style={{ animationFillMode: 'forwards' }}>
                Our Beautiful Moments
              </h2>
              <Camera className="w-6 h-6 text-primary" />
            </div>
            <p className="text-muted-foreground text-lg animate-fade-in-up delay-100 opacity-0" style={{ animationFillMode: 'forwards' }}>
              A collection of memories that make my heart smile 📸
            </p>
          </div>
          
          <PhotoGallery photos={photos} />
        </div>
      </section>

      {/* Gifts Section with Shayari */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <Gift className="w-8 h-8 text-primary animate-bounce" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Special Gifts for Luni
              </h2>
              <Gift className="w-8 h-8 text-primary animate-bounce" />
            </div>
            <p className="text-muted-foreground text-lg">
              Click on the gifts to open them 🎁💕
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {giftShayari.map((gift, index) => (
              <div key={index} className="relative">
                {/* Gift Box */}
                <div 
                  onClick={() => toggleGift(index)}
                  className={`cursor-pointer transition-all duration-500 ${
                    openedGifts.includes(index) ? 'scale-0 h-0 opacity-0' : 'scale-100 opacity-100'
                  }`}
                >
                  <div className="glass-card-strong rounded-3xl p-8 text-center hover:scale-105 transition-transform duration-300 group">
                    <div className="w-24 h-24 mx-auto mb-4 relative">
                      {/* Gift box */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/70 rounded-xl shadow-lg transform group-hover:-translate-y-2 transition-transform duration-300">
                        {/* Ribbon vertical */}
                        <div className="absolute left-1/2 -translate-x-1/2 w-4 h-full bg-rose-300/50" />
                        {/* Ribbon horizontal */}
                        <div className="absolute top-1/2 -translate-y-1/2 w-full h-4 bg-rose-300/50" />
                        {/* Bow */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-6 bg-rose-300 rounded-full" />
                      </div>
                    </div>
                    <p className="text-foreground font-medium">Click to Open Gift {index + 1}</p>
                    <Heart className="w-5 h-5 text-primary mx-auto mt-2 animate-pulse-soft" />
                  </div>
                </div>

                {/* Opened Gift Content */}
                <div 
                  className={`transition-all duration-700 ${
                    openedGifts.includes(index) 
                      ? 'opacity-100 scale-100' 
                      : 'opacity-0 scale-95 absolute inset-0 pointer-events-none'
                  }`}
                >
                  <div className="glass-card-strong rounded-3xl overflow-hidden">
                    <div className="relative bg-black/5">
                      <img 
                        src={gift.photo} 
                        alt={`Gift ${index + 1}`}
                        className="w-full h-auto max-h-[400px] object-contain mx-auto"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <Heart className="w-6 h-6 fill-primary text-primary mb-2 animate-pulse-soft" />
                      </div>
                    </div>
                    <div className="p-6 text-center">
                      <p className="text-lg md:text-xl font-medium text-foreground mb-3 whitespace-pre-line leading-relaxed">
                        {gift.shayari}
                      </p>
                      <p className="text-muted-foreground italic text-sm">
                        {gift.translation}
                      </p>
                      <div className="flex items-center justify-center gap-2 mt-4">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span className="text-primary font-medium">For my Luni</span>
                        <Sparkles className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Messages Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in-up opacity-0" style={{ animationFillMode: 'forwards' }}>
              Words From My Heart
            </h2>
            <p className="text-muted-foreground text-lg animate-fade-in-up delay-100 opacity-0" style={{ animationFillMode: 'forwards' }}>
              Things I want you to always remember, Luni 💌
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {messages.map((msg, index) => (
              <MessageCard
                key={index}
                title={msg.title}
                message={msg.message}
                icon={msg.icon}
                delay={index * 150}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Special Date Section */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="glass-card-strong rounded-3xl p-8 md:p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">
              Our Friendship Timeline
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Every day since we met has been a blessing ✨
            </p>
            <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-primary/10">
              <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-soft" />
              <span className="text-2xl font-bold text-primary">Forever & Always</span>
              <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-soft" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" />
          <span className="text-lg font-medium text-foreground">Made with love, just for you Luni</span>
          <Heart className="w-5 h-5 text-primary fill-primary animate-pulse-soft" />
        </div>
        <p className="text-muted-foreground">
          You're not just my best friend, you're family 💕
        </p>
      </footer>
    </div>
  );
};

export default MainContent;
