import type { SearchRecipesResponseDto } from '../dtos/SearchRecipesResponseDto.js';

type SearchUseCaseResult = {
  items: Array<{ id: string; title: string }>;
  total: number;
};

export const toSearchRecipesResponseDto = (
  result: SearchUseCaseResult,
): SearchRecipesResponseDto => ({
  items: result.items,
  total: result.total,
});
