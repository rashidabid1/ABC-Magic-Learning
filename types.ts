
export type Screen = 'HOME' | 'LEARN' | 'QUIZ' | 'SETTINGS';

export interface AlphabetItem {
  letter: string;
  word: string;
  emoji: string;
  color: string;
}

export interface AppSettings {
  soundEnabled: boolean;
  animationSpeed: 'slow' | 'normal' | 'fast';
}
