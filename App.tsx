
import React, { useState, useEffect } from 'react';
import { Screen, AppSettings } from './types';
import HomeScreen from './components/HomeScreen';
import AlphabetLearn from './components/AlphabetLearn';
import QuizScreen from './components/QuizScreen';
import SettingsScreen from './components/SettingsScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('HOME');
  const [settings, setSettings] = useState<AppSettings>({
    soundEnabled: true,
    animationSpeed: 'normal'
  });

  const resetProgress = () => {
    // In a real app we might reset some stored high score or progress
    console.log("Progress Reset");
    setCurrentScreen('HOME');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'HOME':
        return <HomeScreen onStart={() => setCurrentScreen('LEARN')} onSettings={() => setCurrentScreen('SETTINGS')} onQuiz={() => setCurrentScreen('QUIZ')} />;
      case 'LEARN':
        return <AlphabetLearn settings={settings} onBack={() => setCurrentScreen('HOME')} />;
      case 'QUIZ':
        return <QuizScreen settings={settings} onBack={() => setCurrentScreen('HOME')} />;
      case 'SETTINGS':
        return <SettingsScreen 
          settings={settings} 
          onUpdate={setSettings} 
          onReset={resetProgress} 
          onBack={() => setCurrentScreen('HOME')} 
        />;
      default:
        return <HomeScreen onStart={() => setCurrentScreen('LEARN')} onSettings={() => setCurrentScreen('SETTINGS')} onQuiz={() => setCurrentScreen('QUIZ')} />;
    }
  };

  return (
    <div className="fixed inset-0 overflow-hidden flex flex-col bg-yellow-100">
      <main className="flex-grow">
        {renderScreen()}
      </main>
      
      <footer className="h-10 bg-yellow-400 flex items-center justify-center text-[10px] md:text-xs font-bold text-yellow-900 border-t-4 border-yellow-500">
        Project by Muhammad Rashid | MNS University of Agriculture Multan Pakistan
      </footer>
    </div>
  );
};

export default App;
