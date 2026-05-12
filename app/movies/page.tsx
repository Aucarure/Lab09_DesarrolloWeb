import axios from 'axios'
import SearchSection from './SearchSection'
import MovieCard from './MovieCard'
import PopularGrid from './PopularGrid'


const API_KEY = '65539d6e'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

async function getPopularMovies(): Promise<Movie[]> {
  const searches = ['marvel', 'batman', 'star wars']
  const results = await Promise.all(
    searches.map(q => axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${q}`))
  )
  const allMovies: Movie[] = []
  results.forEach(res => {
    if (res.data.Response === 'True') {
      allMovies.push(...res.data.Search.slice(0, 4))
    }
  })
  return allMovies
}

export default async function MoviesPage() {
  const popular = await getPopularMovies()

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950 border-b border-gray-800">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #7c3aed 0%, transparent 50%), radial-gradient(circle at 80% 50%, #ec4899 0%, transparent 50%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 text-purple-400 text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
            Powered by OMDb API · SSR + CSR
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            CineVault
          </h1>
          <p className="text-gray-400 text-xl max-w-xl mx-auto">
            Explora millones de películas y series. Busca, descubre y sumérgete.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Sección SSR */}
        <div className="mb-4 flex items-center gap-3">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-400 text-xs font-bold uppercase tracking-widest">Server Side Rendering</span>
        </div>
        <h2 className="text-3xl font-black mb-2">🔥 Películas Populares</h2>
        <p className="text-gray-500 text-sm mb-8">Cargadas desde el servidor al abrir la página</p>

        <PopularGrid movies={popular} />
        {/* Separador */}
        <div className="my-16 flex items-center gap-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
          <div className="flex items-center gap-2 bg-gray-900 border border-gray-700 rounded-full px-4 py-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            <span className="text-blue-400 text-xs font-bold uppercase tracking-widest">Client Side Rendering</span>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
        </div>

        <h2 className="text-3xl font-black mb-2 text-center">🔎 Buscar</h2>
        <p className="text-gray-500 text-sm mb-2 text-center">Resultados en tiempo real sin recargar la página</p>

        <SearchSection />
      </div>
    </div>
  )
}