'use client'  
interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

interface Props {
  movie: Movie
  onClick: (id: string) => void
}

export default function MovieCard({ movie, onClick }: Props) {
  return (
    <div
      onClick={() => onClick(movie.imdbID)}
      className="group relative cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 bg-gray-900"
    >
      <div className="relative overflow-hidden">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.png'}
          alt={movie.Title}
          className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x450?text=No+Image'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <span className="inline-block bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            {movie.Type}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-white font-bold text-sm leading-tight line-clamp-2">{movie.Title}</h3>
        <p className="text-gray-400 text-xs mt-1">{movie.Year}</p>
      </div>
    </div>
  )
}