export type SearchRecipesResponseDto = {
  items: Array<{ id: string; title: string }>;
  total: number;
};
