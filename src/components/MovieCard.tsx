import { Link } from "react-router-dom";
import { useFavorites } from "../context/favorites-context";
import type React from "react";

export default function MovieCard({ movie }: { movie: any }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

  const handleFavorites = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite(movie.id)) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie.id);
    }
  };

  const favorite = isFavorite(movie.id);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      
      <Link to={`/movie/${movie.id}`} className="flex-1">
        
        {/* Постер */}
        <div className="aspect-[2/3] overflow-hidden bg-slate-100">
          {movie.primaryImage?.url ? (
            <img
              src={movie.primaryImage.url}
              alt={movie.primaryTitle}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400">
              Нет постера
            </div>
          )}
        </div>

        {/* Контент */}
        <div className="p-4">
          
          {/* Название */}
          <h3 className="font-bold text-slate-800 line-clamp-2 leading-tight">
            {movie.primaryTitle}
          </h3>

          {/* Описание */}
          <p className="text-sm text-slate-500 mt-2 line-clamp-3">
            {movie.description || movie.plot || "Нет описания"}
          </p>

          {/* Жанры */}
          <div className="flex flex-wrap gap-2 mt-3">
            {(movie.genres || []).slice(0, 3).map((genre: any, index: number) => (
              <span
                key={index}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
              >
                {genre.name || genre}
              </span>
            ))}
          </div>

        </div>
      </Link>

      {/* Кнопка избранного */}
      <div className="p-4 pt-0">
        <button
          onClick={handleFavorites}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-all active:scale-95 ${
            favorite
              ? "bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {favorite ? "Удалить" : "В избранное"}
        </button>
      </div>

    </div>
  );
}