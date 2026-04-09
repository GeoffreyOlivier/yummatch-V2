import type { Recipe } from '../entities/Recipe.js';

export interface RecipeRepository {
  getById(id: string): Promise<Recipe | null>;
}
