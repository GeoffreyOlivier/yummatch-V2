import { useState } from 'react';
import { Link } from 'react-router-dom';
import { searchApi } from '../api/search-api';
import { SearchForm } from '../components/SearchForm';

type SearchItem = { id: string; title: string };

export const RecipeSearchPage = (): JSX.Element => {
  const [results, setResults] = useState<SearchItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const onSearch = async (query: string) => {
    try {
      setError(null);
      const data = await searchApi.searchRecipes(query);
      setResults(data.items);
    } catch {
      setError('Search failed');
    }
  };

  return (
    <section>
      <h1>Recipe search</h1>
      <SearchForm onSearch={onSearch} />
      {error ? <p>{error}</p> : null}
      <ul>
        {results.map((item) => (
          <li key={item.id}>
            <Link to={`/recipes/${item.id}`}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
