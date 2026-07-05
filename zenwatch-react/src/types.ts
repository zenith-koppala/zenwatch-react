export type MediaType = 'movie' | 'anime';

export type Glyph =
  | 'flame' | 'leaf' | 'ghost' | 'bot' | 'sword'
  | 'heart' | 'compass' | 'moon' | 'zap';

export interface Title {
  id: number;
  type: MediaType;
  name: string;
  genre: string[];
  year: number;
  match: number;
  duration?: string;
  episodes?: string;
  glyph: Glyph;
  tags: string[];
  syn: string;
  youtubeId: string;
  studio: string;
  paletteSeed: number;
}

export type NavMode = 'home' | 'movies' | 'anime' | 'mylist';
