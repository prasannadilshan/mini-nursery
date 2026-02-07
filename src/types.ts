// src/types/Plant.ts
export type Difficulty = "Easy" | "Medium" | "Hard";

export type Plant = {
  id: number;
  name: string;
  scientificName: string;
  difficulty: Difficulty;
  light: string;
  water: string;
  rarity: string;
  description: string;
};
