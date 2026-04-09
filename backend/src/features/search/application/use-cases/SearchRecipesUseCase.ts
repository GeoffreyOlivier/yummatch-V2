import type { SearchQuery } from '../../domain/value-objects/SearchQuery.js';

type SearchResult = {
  items: Array<{ id: string; title: string }>;
  total: number;
};

export class SearchRecipesUseCase {
  async execute(query: SearchQuery): Promise<SearchResult> {
    // Placeholder for real infra repository.
    return {
      items: [
        {
          id: 'sample-recipe-1',
          title: `Result for "${query.q}"`,
        },
      ],
      total: 1,
    };
  }
}
