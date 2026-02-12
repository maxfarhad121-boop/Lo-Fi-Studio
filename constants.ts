import { ArtStyle, Mood, FontStyle } from './types';

export const ART_STYLES = Object.values(ArtStyle);
export const MOODS = Object.values(Mood);
export const FONT_STYLES = Object.values(FontStyle);

export const DEFAULT_PROMPT = "A girl studying at a desk near a rainy window with a sleeping cat";
export const DEFAULT_STYLE = ArtStyle.Anime;
export const DEFAULT_MOOD = Mood.Cozy;

export const GOOGLE_FONTS_MAP: Record<string, string> = {
  [FontStyle.Retro]: "'VT323', monospace",
  [FontStyle.Handwritten]: "'Pacifico', cursive",
  [FontStyle.Modern]: "'Comfortaa', cursive",
  [FontStyle.Bold]: "'Abril Fatface', cursive",
  [FontStyle.Standard]: "'Inter', sans-serif",
};
