import { View } from './App';

export interface Artwork {
  id: string;
  title: string;
  year: string;
  medium: string;
  imageUrl: string;
  width: number;
  height: number;
  description: string;
}

export interface NavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isScrolled: boolean;
}

export interface CritiqueResponse {
  critique: string;
  styleAnalysis: string;
  suggestions: string;
}
