// src/types.ts

// Type used when displaying or selecting a plant
export interface Plant {
  id: number;
  name: string;
  scientific: string;
  difficulty: string;
  light: string;
  water: string;
  rarity: string;
  description: string;
}

// Type used when adding a plant (id is auto-generated)
export interface PlantInput {
  name: string;
  scientific: string;
  difficulty: string;
  light: string;
  water: string;
  rarity: string;
  description: string;
}

// Types coming from the UserService API
export interface User {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  company?: {
    name: string;
  };
  address?: {
    city?: string;
  };
}
