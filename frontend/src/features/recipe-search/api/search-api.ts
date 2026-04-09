import { httpClient } from '../../../shared/api/http-client';
import type { Recipe } from '../../../shared/types/recipe';

type SearchResult = {
  items: Recipe[];
  total: number;
};

export const searchApi = {
  async searchRecipes(query: string): Promise<SearchResult> {
    const response = await httpClient.request<SearchResult>(
      `/search?q=${encodeURIComponent(query)}&page=1&limit=10`,
      'GET',
    );

    if (!response.success || !response.data) {
      throw new Error(response.error?.message ?? 'Search failed');
    }

    return response.data;
  },
};
