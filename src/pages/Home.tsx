import { useEffect, useState } from "react";
import { boardMovies, searchMovies } from "../services/api";
import SearchBar from "../components/SearchBar";
import MoviesList from "../components/MoviesList";

export default function Home() {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    boardMovies()
      .then((data) => {
        console.log("BOARD MOVIES:", data);

        // 🚨 защита от разных форматов API
        setMovies(data?.titles || data?.results || data || []);
      })
      .catch((err) => {
        console.log(err);
        setMovies([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSearch = (query: string) => {
    searchMovies(query)
      .then((data) => {
        console.log("SEARCH:", data);

        setMovies(data?.titles || data?.results || data || []);
      })
      .catch((err) => {
        console.log(err);
        setMovies([]);
      });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
          Поиск Популярных Фильмов
        </h1>

        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
          Здесь вы можете найти информацию о фильмах
        </p>

        <SearchBar onSearch={handleSearch} />
      </div>

      {/* loading state */}
      {loading ? (
        <div className="text-center text-slate-500">Загрузка...</div>
      ) : (
        <MoviesList movies={movies} />
      )}

    </div>
  );
}