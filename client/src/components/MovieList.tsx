import type { Movie } from '../types';

interface MovieListProps {
  movies: Movie[];
  query: string;
  onQueryChange: (query: string) => void;
}

export function MovieList({ movies, query, onQueryChange }: MovieListProps) {
  if (movies.length === 0) {
    return <p>Список пуст. Добавьте первый фильм.</p>;
  }

  const normalizedQuery = query.trim().toLowerCase();
  const foundMovies = movies.filter((movie) => movie.title.toLowerCase().includes(normalizedQuery));

  return (
    <section>
      <label>
        Поиск по списку
        <input type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} />
      </label>
      {foundMovies.length === 0 ? (
        <p role="status">Ничего не найдено.</p>
      ) : (
        <ul>
          {foundMovies.map((movie) => (
            <li key={movie.id}>{movie.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
