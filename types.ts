export enum ArtStyle {
  Anime = 'Anime',
  PixelArt = 'Pixel Art',
  Watercolor = 'Watercolor',
  OilPainting = 'Oil Painting',
  Cyberpunk = 'Cyberpunk',
  Vaporwave = 'Vaporwave',
  PencilSketch = 'Pencil Sketch',
  StudioGhibli = 'Studio Ghibli Style'
}

export enum Mood {
  Cozy = 'Cozy',
  Melancholic = 'Melancholic',
  Energetic = 'Energetic',
  Chill = 'Chill',
  Nostalgic = 'Nostalgic',
  Dreamy = 'Dreamy',
  Dark = 'Dark'
}

export enum FontStyle {
  Retro = 'VT323',
  Handwritten = 'Pacifico',
  Modern = 'Comfortaa',
  Bold = 'Abril Fatface',
  Standard = 'Inter'
}

export interface TextOverlay {
  id: string;
  text: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  fontSize: number;
  color: string;
  fontFamily: FontStyle;
  shadow: boolean;
  opacity: number;
}

export interface GenerationParams {
  prompt: string;
  style: ArtStyle;
  mood: Mood;
  aspectRatio: string;
}
