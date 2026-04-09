import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../../../shared/domain/errors/AppError.js';
import { ok } from '../../../../shared/infrastructure/http/response/api-response.js';
import { GetRecipeDetailsUseCase } from '../../application/use-cases/GetRecipeDetailsUseCase.js';
import { toRecipeDetailsResponseDto } from '../mappers/recipe.mapper.js';
import { recipeIdParamsSchema } from '../validators/recipe.validator.js';

const getRecipeDetailsUseCase = new GetRecipeDetailsUseCase();

export class RecipesController {
  async getById(req: Request, res: Response): Promise<void> {
    const parsed = recipeIdParamsSchema.safeParse(req.params);
    if (!parsed.success) {
      throw new AppError(parsed.error.message, StatusCodes.BAD_REQUEST);
    }

    const recipe = await getRecipeDetailsUseCase.execute(parsed.data.recipeId);
    res.json(ok(toRecipeDetailsResponseDto(recipe)));
  }
}
