import type { Recipe } from '../../domain/entities/Recipe.js';
import type { RecipeDetailsResponseDto } from '../dtos/RecipeDetailsResponseDto.js';

export const toRecipeDetailsResponseDto = (recipe: Recipe): RecipeDetailsResponseDto => ({
  id: recipe.id,
  title: recipe.title,
  description: recipe.description,
});
