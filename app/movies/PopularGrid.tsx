'use client'
import MovieCard from './MovieCard'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

export default function PopularGrid({ movies }: { movies: Movie[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {movies.map(movie => (
        <MovieCard key={movie.imdbID} movie={movie} onClick={() => {}} />
      ))}
    </div>
  )
}