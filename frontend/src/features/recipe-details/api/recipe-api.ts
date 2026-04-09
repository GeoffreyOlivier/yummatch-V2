import { httpClient } from '../../../shared/api/http-client';
import type { Recipe } from '../../../shared/types/recipe';

export const recipeApi = {
  async getRecipeById(recipeId: string): Promise<Recipe> {
    const response = await httpClient.request<Recipe>(`/recipes/${recipeId}`, 'GET');
    if (!response.success || !response.data) {
      throw new Error(response.error?.message ?? 'Failed to load recipe');
    }
    return response.data;
  },
};
