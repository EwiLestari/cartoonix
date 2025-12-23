import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'
import moviesData from '../data/movies.json'

const STORAGE_KEY = 'cartoonix_movies'

const Movies = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [allMovies, setAllMovies] = useState([])
  const [filteredMovies, setFilteredMovies] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [sortBy, setSortBy] = useState('rating')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)

  const moviesPerPage = 9

  /* ===============================
     LOAD MOVIES (FIX UTAMA)
     =============================== */
  const loadMovies = () => {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          setAllMovies(parsed)
          setFilteredMovies(parsed)
          return
        }
      } catch (err) {
        console.error('Invalid movies data:', err)
      }
    }

    // fallback ke default
    setAllMovies(moviesData)
    setFilteredMovies(moviesData)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(moviesData))
  }

  /* ===============================
     INITIAL LOAD + STORAGE SYNC
     =============================== */
  useEffect(() => {
    loadMovies()
    setLoading(false)

    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        loadMovies()
      }
    }

    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  /* ===============================
     FILTER & SORT (TETAP)
     =============================== */
  useEffect(() => {
    let filtered = [...allMovies]

    if (searchTerm) {
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        movie.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedGenre !== 'All') {
      filtered = filtered.filter(movie =>
        movie.genre.includes(selectedGenre)
      )
    }

    filtered.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'year') return a.year - b.year
      if (sortBy === 'yeart') return b.year - a.year
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return 0
    })

    setFilteredMovies(filtered)
    setCurrentPage(1)
  }, [allMovies, searchTerm, selectedGenre, sortBy])

  /* ===============================
     URL PARAM
     =============================== */
  useEffect(() => {
    const genre = searchParams.get('genre')
    if (genre) {
      setSelectedGenre(
        genre.charAt(0).toUpperCase() + genre.slice(1)
      )
    }
  }, [searchParams])

  /* ===============================
     PAGINATION
     =============================== */
  const indexOfLastMovie = currentPage * moviesPerPage
  const indexOfFirstMovie = indexOfLastMovie - moviesPerPage
  const currentMovies = filteredMovies.slice(
    indexOfFirstMovie,
    indexOfLastMovie
  )

  const allGenres = ['All', ...new Set(allMovies.flatMap(m => m.genre))]

  const handleSearch = (e) => setSearchTerm(e.target.value)

  const handleGenreChange = (genre) => {
    setSelectedGenre(genre)
    genre === 'All'
      ? setSearchParams({})
      : setSearchParams({ genre: genre.toLowerCase() })
  }

  /* ===============================
     LOADING UI (TETAP)
     =============================== */
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading movies...</p>
        </div>
      </div>
    )
  }

  /* ===============================
     JSX TIDAK DIUBAH
     =============================== */
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">All Cartoons</h1>
        <p className="text-gray-400">
          Browse our collection of {allMovies.length} cartoons
        </p>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Search</label>
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search cartoons..."
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Genre</label>
            <select
              value={selectedGenre}
              onChange={(e) => handleGenreChange(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg"
            >
              {allGenres.map(genre => (
                <option key={genre}>{genre}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg"
            >
              <option value="rating">Rating (High to Low)</option>
              <option value="yeart">Year (Newest First)</option>
              <option value="year">Year (Oldest First)</option>
              <option value="title">Title (A to Z)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-gray-400">
          Showing {Math.min(moviesPerPage, currentMovies.length)} of {filteredMovies.length} cartoons
          {selectedGenre !== 'All' && ` in ${selectedGenre}`}
        </div>
        <div className="text-sm text-gray-400">
          Page {currentPage} of {Math.ceil(filteredMovies.length / moviesPerPage)}
        </div>
      </div>

      {currentMovies.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(filteredMovies.length / moviesPerPage)}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">😕</div>
          <h3 className="text-xl font-bold mb-2">No cartoons found</h3>
          <p className="text-gray-400">Try a different search or filter</p>
        </div>
      )}
    </div>
  )
}

export default Movies
