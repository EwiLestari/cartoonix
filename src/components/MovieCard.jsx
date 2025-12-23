import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const MovieCard = ({ movie }) => {
  const { user, isFavorited, addToFavorites, removeFromFavorites } = useAuth()
  
  const favorited = isFavorited(movie.id)

  const handleFavoriteClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!user) {
      alert('Please login to add favorites')
      return
    }
    
    if (favorited) {
      removeFromFavorites(movie.id)
    } else {
      addToFavorites(movie)
    }
  }

  return (
    <Link to={`/movie/${movie.id}`} className="block group">
      <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-700/50">
        {/* Image Container */}
        <div className="relative h-56 overflow-hidden">
          <img 
            src={movie.poster} 
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg=gray-900 via-transparent to-transparent opacity-60"></div>
          
          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
            <div className="px-2 py-1 bg-black/70 rounded backdrop-blur-sm">
              <span className="text-xs font-medium text-white">
                {movie.type === 'movie' ? '🎬 Movie' : '📺 Series'}
              </span>
            </div>
            
            {/* Favorite Button */}
            <button
              onClick={handleFavoriteClick}
              className={`p-2 rounded-full backdrop-blur-sm transition-colors ${favorited ? 'bg-red-500/90' : 'bg-black/60'}`}
            >
              {favorited ? '❤️' : '🤍'}
            </button>
          </div>
          
          {/* Rating Badge */}
          <div className="absolute bottom-3 left-3">
            <div className="flex items-center space-x-1 px-3 py-1 bg-black/70 rounded-full backdrop-blur-sm">
              <span className="text-yellow-400">⭐</span>
              <span className="font-bold text-white">{movie.rating}</span>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-bold mb-2 truncate group-hover:text-purple-300 transition-colors">
            {movie.title}
          </h3>
          
          <div className="flex justify-between text-sm text-gray-400 mb-3">
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
          </div>
          
          {/* Genre Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genre.slice(0, 2).map((genre, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-gray-700 text-xs rounded-full font-medium"
              >
                {genre}
              </span>
            ))}
            {movie.genre.length > 2 && (
              <span className="px-3 py-1 bg-gray-700 text-xs rounded-full font-medium">
                +{movie.genre.length - 2}
              </span>
            )}
          </div>
          
          {/* Description */}
          <p className="text-gray-300 text-sm mb-4 line-clamp-2">
            {movie.description}
          </p>
          
          {/* Watch Button */}
          <button className="w-full py-2 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Watch Now
          </button>
        </div>
      </div>
    </Link>
  )
}

export default MovieCard