import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieById } from "../services/api";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    if (id) {
      getMovieById(id).then((data) => {
        setMovie(data);
      });
    }
  }, [id]);

  if (!movie) {
    return <div className="p-6">Загрузка...</div>;
  }

  // 🔥 безопасный рейтинг (ВАЖНО)
  const rating =
    typeof movie.rating === "object"
      ? movie.rating?.aggregateRating
      : movie.rating || movie.vote_average || "N/A";

  // 🎭 безопасные жанры
  const genres = Array.isArray(movie.genres)
    ? movie.genres
    : Array.isArray(movie.genreNames)
    ? movie.genreNames
    : [];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex flex-col md:flex-row gap-6">

        {/* 📌 Постер */}
        <div className="w-full md:w-1/3">
          {movie.image || movie.primaryImage?.url ? (
            <img
              src={movie.image || movie.primaryImage?.url}
              alt={movie.title}
              className="w-full rounded-xl shadow-md"
            />
          ) : (
            <div className="h-96 bg-slate-200 flex items-center justify-center">
              Нет постера
            </div>
          )}
        </div>

        {/* 📌 Информация */}
        <div className="flex-1">

          {/* 🎬 Название */}
          <h1 className="text-3xl font-bold text-slate-800">
            {movie.title || movie.originalTitle}
          </h1>

          {/* ⭐ Рейтинг */}
          <div className="mt-2 text-yellow-500 text-lg font-semibold">
            ⭐ {rating}
          </div>

          {/* 🎭 Жанры */}
          <div className="flex flex-wrap gap-2 mt-3">
            {genres.map((genre: any, index: number) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
              >
                {genre.name || genre}
              </span>
            ))}
          </div>

          {/* 📝 Описание */}
          <p className="mt-6 text-slate-600 leading-relaxed">
            {movie.description ||
              movie.plot ||
              movie.overview ||
              "ℹ️ Описание недоступно"}
          </p>

        </div>
      </div>
    </div>
  );
}