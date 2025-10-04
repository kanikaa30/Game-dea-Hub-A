export type DifficultyLevel = 'Casual' | 'Moderate' | 'Hardcore';

export interface GameIdea {
  id: string;
  title: string;
  summary: string;
  genre: string;
  difficulty: DifficultyLevel;
  gameplay: string;
  uniqueFeatures: string[];
  audience: string;
  artStyle: string;
  inspiration: string[];
  platforms: string[];
  tags: string[];
  createdAt: string;
}
