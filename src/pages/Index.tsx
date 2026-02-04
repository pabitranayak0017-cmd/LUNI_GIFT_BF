import { useState } from 'react';
import PasswordScreen from '@/components/PasswordScreen';
import MainContent from '@/components/MainContent';

const Index = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <div className="min-h-screen">
      {!isUnlocked ? (
        <PasswordScreen onUnlock={() => setIsUnlocked(true)} />
      ) : (
        <div className="animate-fade-in">
          <MainContent />
        </div>
      )}
    </div>
  );
};

export default Index;
