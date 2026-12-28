import { useEffect, useState } from 'react';
import { MovieForm } from './components/MovieForm';
import { MovieList } from './components/MovieList';
import type { Movie, RequestStatus } from './types';

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<RequestStatus>('loading');
  const [query, setQuery] = useState('');

  useEffect(() => {
    async function loadMovies() {
      try {
        const response = await fetch('/api/movies');
        if (!response.ok) throw new Error('GET /api/movies: ' + response.status);
        setMovies((await response.json()) as Movie[]);
        setStatus('ready');
      } catch {
        setStatus('error');
      }
    }

    void loadMovies();
  }, []);

  async function addMovie(title: string) {
    const response = await fetch('/api/movies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!response.ok) throw new Error('POST /api/movies: ' + response.status);
    const created = (await response.json()) as Movie;
    setMovies((current) => [...current, created]);
    setQuery('');
  }

  return (
    <main>
      <h1>Фильмы, которые хочу посмотреть</h1>
      <MovieForm disabled={status !== 'ready'} onAdd={addMovie} />
      {status === 'loading' && <p role="status">Загрузка…</p>}
      {status === 'error' && (
        <p role="alert">Не удалось загрузить фильмы. Проверьте, что сервер работает, и обновите страницу.</p>
      )}
      {status === 'ready' && <MovieList movies={movies} query={query} onQueryChange={setQuery} />}
    </main>
  );
}
