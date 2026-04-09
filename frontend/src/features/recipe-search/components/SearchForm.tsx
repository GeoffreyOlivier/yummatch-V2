import { FormEvent, useState } from 'react';

type Props = {
  onSearch: (query: string) => void;
};

export const SearchForm = ({ onSearch }: Props): JSX.Element => {
  const [query, setQuery] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (query.trim().length < 2) return;
    onSearch(query.trim());
  };

  return (
    <form onSubmit={submit}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search recipe..."
        minLength={2}
      />
      <button type="submit">Search</button>
    </form>
  );
};
