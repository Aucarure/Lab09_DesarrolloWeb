'use client'
import { useState, useEffect, useRef } from 'react'
import MovieCard from './MovieCard'
import axios from 'axios'

const API_KEY = '65539d6e'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

interface MovieDetail {
  Title: string
  Year: string
  Rated: string
  Runtime: string
  Genre: string
  Director: string
  Actors: string
  Plot: string
  Poster: string
  imdbRating: string
  imdbVotes: string
  Type: string
  BoxOffice: string
  Awards: string
  Language: string
  Country: string
}

export default function SearchSection() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<MovieDetail | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [error, setError] = useState('')
  const debounceRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setError('')
      return
    }
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
        if (res.data.Response === 'True') {
          setResults(res.data.Search)
        } else {
          setResults([])
          setError('No se encontraron resultados.')
        }
      } catch {
        setError('Error al buscar.')
      }
      setLoading(false)
    }, 500)
  }, [query])

  const openDetail = async (id: string) => {
    setModalOpen(true)
    setLoadingDetail(true)
    const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
    setSelected(res.data)
    setLoadingDetail(false)
  }

  const closeModal = () => {
    setModalOpen(false)
    setSelected(null)
  }

  return (
    <div className="mt-16">
      {/* Search bar */}
      <div className="relative max-w-2xl mx-auto mb-10">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-30" />
        <div className="relative flex items-center bg-gray-900 border-2 border-gray-700 rounded-2xl overflow-hidden focus-within:border-purple-500 transition-colors">
          <span className="pl-5 text-2xl">🔍</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca películas, series, documentales..."
            className="w-full bg-transparent text-white placeholder-gray-500 px-4 py-5 text-lg outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="pr-5 text-gray-500 hover:text-white transition">✕</button>
          )}
        </div>
      </div>

      {/* Estado de carga */}
      {loading && (
        <div className="flex justify-center py-12">
          <div className="flex gap-2">
            {[0,1,2].map(i => (
              <div key={i} className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <p className="text-center text-gray-500 py-8 text-lg">{error}</p>
      )}

      {/* Resultados */}
      {!loading && results.length > 0 && (
        <div>
          <p className="text-gray-400 text-sm mb-4 text-center">
            {results.length} resultado{results.length !== 1 ? 's' : ''} para <span className="text-purple-400 font-semibold">"{query}"</span>
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {results.map(movie => (
              <MovieCard key={movie.imdbID} movie={movie} onClick={openDetail} />
            ))}
          </div>
        </div>
      )}

      {/* Placeholder inicial */}
      {!query && !loading && (
        <div className="text-center py-16 text-gray-600">
          <div className="text-6xl mb-4">🎬</div>
          <p className="text-xl">Escribe algo para buscar...</p>
          <p className="text-sm mt-2">Películas, series, documentales y más</p>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative bg-gray-900 rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl border border-gray-700 max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            {loadingDetail ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent" />
              </div>
            ) : selected && (
              <>
                {/* Header con poster */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900" />
                  <img
                    src={selected.Poster !== 'N/A' ? selected.Poster : 'https://via.placeholder.com/800x400?text=No+Image'}
                    alt={selected.Title}
                    className="w-full h-64 object-cover object-top"
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x400?text=No+Image' }}
                  />
                  <button
                    onClick={closeModal}
                    className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white w-10 h-10 rounded-full flex items-center justify-center text-xl transition"
                  >✕</button>
                  <div className="absolute bottom-4 left-6">
                    <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
                      {selected.Type}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h2 className="text-3xl font-black text-white">{selected.Title}</h2>
                      <p className="text-gray-400 mt-1">{selected.Year} · {selected.Runtime} · {selected.Rated}</p>
                    </div>
                    <div className="text-center bg-yellow-400/10 border border-yellow-400/30 rounded-2xl px-5 py-3">
                      <p className="text-yellow-400 text-3xl font-black">⭐ {selected.imdbRating}</p>
                      <p className="text-gray-500 text-xs mt-1">{selected.imdbVotes} votos</p>
                    </div>
                  </div>

                  {/* Géneros */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {selected.Genre.split(', ').map(g => (
                      <span key={g} className="bg-purple-500/20 text-purple-300 text-xs px-3 py-1 rounded-full border border-purple-500/30">
                        {g}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-300 leading-relaxed mb-5">{selected.Plot}</p>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-gray-800 rounded-xl p-3">
                      <p className="text-gray-500 text-xs uppercase tracking-wide">Director</p>
                      <p className="text-white font-semibold mt-1">{selected.Director}</p>
                    </div>
                    <div className="bg-gray-800 rounded-xl p-3">
                      <p className="text-gray-500 text-xs uppercase tracking-wide">Actores</p>
                      <p className="text-white font-semibold mt-1">{selected.Actors}</p>
                    </div>
                    <div className="bg-gray-800 rounded-xl p-3">
                      <p className="text-gray-500 text-xs uppercase tracking-wide">País / Idioma</p>
                      <p className="text-white font-semibold mt-1">{selected.Country} · {selected.Language}</p>
                    </div>
                    <div className="bg-gray-800 rounded-xl p-3">
                      <p className="text-gray-500 text-xs uppercase tracking-wide">Box Office</p>
                      <p className="text-white font-semibold mt-1">{selected.BoxOffice || 'N/A'}</p>
                    </div>
                  </div>

                  {selected.Awards !== 'N/A' && (
                    <div className="mt-3 bg-yellow-400/10 border border-yellow-400/20 rounded-xl p-3">
                      <p className="text-yellow-400 text-xs uppercase tracking-wide font-bold">🏆 Premios</p>
                      <p className="text-gray-300 text-sm mt-1">{selected.Awards}</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}