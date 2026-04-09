import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../../../shared/domain/errors/AppError.js';
import type { Recipe } from '../../domain/entities/Recipe.js';

export class GetRecipeDetailsUseCase {
  async execute(recipeId: string): Promise<Recipe> {
    // Placeholder implementation for initial scaffold.
    if (!recipeId) {
      throw new AppError('Recipe id is required', StatusCodes.BAD_REQUEST);
    }

    return {
      id: recipeId,
      title: 'Sample recipe',
      description: 'Replace with repository-driven implementation',
    };
  }
}
