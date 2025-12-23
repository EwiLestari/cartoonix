import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'

const Home = () => {
  const { user, favorites } = useAuth()
  const [movies, setMovies] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const moviesPerPage = 6

  useEffect(() => {
    const savedMovies = localStorage.getItem('cartoonix_movies')
    if (savedMovies) {
      setMovies(JSON.parse(savedMovies))
    }
  }, [])

  const indexOfLastMovie = currentPage * moviesPerPage
  const indexOfFirstMovie = indexOfLastMovie - moviesPerPage
  const currentMovies = movies.slice(indexOfFirstMovie, indexOfLastMovie)

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-purple-900/40 to-pink-900/40 z-10"></div>
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1635805737707-575885ab0820?w=1200&auto=format&fit=crop"
          alt="Cartoon Banner"
          className="w-full h-64 md:h-80 object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400">Cartoonix</span>
          </h1>
          <p className="text-lg text-gray-300 mb-6 max-w-2xl">
            Stream your favorite cartoons anytime, anywhere. From classics to modern hits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/movies"
              className="px-8 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-bold hover:opacity-90 transition"
            >
              Start Watching
            </Link>
            {!user && (
              <Link 
                to="/login"
                className="px-8 py-3 bg-gray-800 border border-gray-700 rounded-lg font-bold hover:bg-gray-700 transition"
              >
                Create Account
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 text-center border border-gray-700/50">
          <div className="text-3xl font-bold text-purple-400">24+</div>
          <div className="text-gray-400">Cartoons</div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 text-center border border-gray-700/50">
          <div className="text-3xl font-bold text-pink-400">8.5</div>
          <div className="text-gray-400">Avg Rating</div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 text-center border border-gray-700/50">
          <div className="text-3xl font-bold text-blue-400">100+</div>
          <div className="text-gray-400">Episodes</div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 text-center border border-gray-700/50">
          <div className="text-3xl font-bold text-green-400">24/7</div>
          <div className="text-gray-400">Streaming</div>
        </div>
      </div>

      {/* Featured Movies */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Cartoons</h2>
          <div className="text-sm text-gray-400">
          Page {currentPage} of {Math.ceil(movies.length / moviesPerPage)}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        
        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(movies.length / moviesPerPage)}
          onPageChange={setCurrentPage}
        />
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Browse Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Comedy', icon: '😂', color: 'from-yellow-500 to-orange-500' },
            { name: 'Adventure', icon: '🗺️', color: 'from-green-500 to-teal-500' },
            { name: 'Fantasy', icon: '🧙', color: 'from-purple-500 to-pink-500' },
            { name: 'Sci-Fi', icon: '🚀', color: 'from-blue-500 to-cyan-500' }
          ].map(category => (
            <Link 
              key={category.name}
              to={`/movies?genre=${category.name.toLowerCase()}`}
              className={`bg-linear-to-br ${category.color} p-6 rounded-xl text-center hover:scale-105 transition-transform`}
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="text-xl font-bold">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {user && (
        <div className="bg-linear-to-r from-purple-900/30 to-pink-900/30 rounded-2xl p-8 border border-purple-500/20">
          <h2 className="text-2xl font-bold mb-4">Your Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-400">{favorites.length}</div>
              <div className="text-gray-400">Favorites</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl font-bold text-pink-400">0</div>
              <div className="text-gray-400">Watched</div>
            </div>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-400">0</div>
              <div className="text-gray-400">Comments</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home;