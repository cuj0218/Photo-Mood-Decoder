export interface AnalysisResult {
  mainColors: string[];
  colorNames: string[];
  mood: string;
  moodDescription: string;
  suggestions: {
    backgroundColor: string[];
    accentColors: string[];
    fontPairings: string[];
  };
  pinterestKeywords: string[];
  shootingTips: string[];
  lightingAdvice: string;
  generativePrompt: string;
}

export interface ColorSwatchProps {
  color: string;
  name?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}