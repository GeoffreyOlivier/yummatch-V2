import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../../../shared/domain/errors/AppError.js';
import { ok } from '../../../../shared/infrastructure/http/response/api-response.js';
import { SearchRecipesUseCase } from '../../application/use-cases/SearchRecipesUseCase.js';
import { toSearchRecipesResponseDto } from '../mappers/search.mapper.js';
import { searchQuerySchema } from '../validators/search.validator.js';

const searchRecipesUseCase = new SearchRecipesUseCase();

export class SearchController {
  async search(req: Request, res: Response): Promise<void> {
    const parsedQuery = searchQuerySchema.safeParse(req.query);
    if (!parsedQuery.success) {
      throw new AppError(parsedQuery.error.message, StatusCodes.BAD_REQUEST);
    }

    const result = await searchRecipesUseCase.execute(parsedQuery.data);
    res.json(ok(toSearchRecipesResponseDto(result)));
  }
}
