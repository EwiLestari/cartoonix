import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import MovieCard from '../components/MovieCard'

const Favorites = () => {
  const { user, favorites, removeFromFavorites } = useAuth()

  if (!user) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 mx-auto mb-6 bg-linear-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
          <span className="text-3xl">🔒</span>
        </div>
        <h2 className="text-2xl font-bold mb-4">Login Required</h2>
        <p className="text-gray-400 mb-6">Please login to view your favorites</p>
        <Link
          to="/login"
          className="px-6 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-medium hover:opacity-90 transition inline-block"
        >
          Go to Login
        </Link>
      </div>
    )
  }

  const handleRemoveAll = () => {
    if (window.confirm('Are you sure you want to remove all favorites?')) {
      favorites.forEach(movie => {
        removeFromFavorites(movie.id)
      })
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Favorites</h1>
          <p className="text-gray-400">
            Your personal collection of favorite cartoons
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="px-4 py-2 bg-gray-800/50 rounded-lg">
            <span className="font-bold text-purple-400">{favorites.length}</span>
            <span className="text-gray-400 ml-2">
              {favorites.length === 1 ? 'cartoon' : 'cartoons'}
            </span>
          </div>
          
          {favorites.length > 0 && (
            <button
              onClick={handleRemoveAll}
              className="px-4 py-2 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded-lg transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Favorites List */}
      {favorites.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map(movie => (
              <div key={movie.id} className="relative group">
                <MovieCard movie={movie} />
                <button
                  onClick={() => removeFromFavorites(movie.id)}
                  className="absolute top-4 right-4 p-2 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  title="Remove from favorites"
                >
                  ❌
                </button>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="bg-linear-to-r from-purple-900/20 to-pink-900/20 rounded-2xl p-8 border border-purple-500/20">
            <h3 className="text-xl font-bold mb-4">Your Favorites Stats</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-800/30 rounded-lg p-4">
                <div className="text-2xl font-bold text-purple-400">
                  {favorites.length}
                </div>
                <div className="text-gray-400 text-sm">Total</div>
              </div>
              <div className="bg-gray-800/30 rounded-lg p-4">
                <div className="text-2xl font-bold text-pink-400">
                  {favorites.filter(m => m.type === 'movie').length}
                </div>
                <div className="text-gray-400 text-sm">Movies</div>
              </div>
              <div className="bg-gray-800/30 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-400">
                  {favorites.filter(m => m.type === 'series').length}
                </div>
                <div className="text-gray-400 text-sm">Series</div>
              </div>
              <div className="bg-gray-800/30 rounded-lg p-4">
                <div className="text-2xl font-bold text-yellow-400">
                  {favorites.length > 0 
                    ? (favorites.reduce((sum, m) => sum + m.rating, 0) / favorites.length).toFixed(1)
                    : '0.0'
                  }
                </div>
                <div className="text-gray-400 text-sm">Avg Rating</div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-6 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-full flex items-center justify-center">
            <span className="text-4xl">❤️</span>
          </div>
          <h2 className="text-2xl font-bold mb-4">No Favorites Yet</h2>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Start adding your favorite cartoons by clicking the heart icon on any cartoon card!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/movies"
              className="px-6 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-medium hover:opacity-90 transition"
            >
              Browse Cartoons
            </Link>
            <Link
              to="/"
              className="px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg font-medium hover:bg-gray-700 transition"
            >
              Go to Home
            </Link>
          </div>
        </div>
      )}

      {/* Tips */}
      {favorites.length > 0 && (
        <div className="bg-gray-800/30 rounded-xl p-6">
          <h3 className="font-bold mb-3 flex items-center">
            <span className="text-yellow-400 mr-2">💡</span>
            Tips for Managing Favorites
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              Click the heart icon again to remove from favorites
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              Hover over cartoon cards to see the remove button
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              Favorites are saved in your browser's local storage
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default Favorites