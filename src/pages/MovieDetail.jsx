import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import moviesData from '../data/movies.json'

const MovieDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { 
    user, 
    addToWatchHistory, 
    addComment, 
    getCommentsByMovie,
    updateComment,
    deleteComment,
    isFavorited, 
    addToFavorites, 
    removeFromFavorites 
  } = useAuth()
  
const [movie, setMovie] = useState(null)
const [similarMovies, setSimilarMovies] = useState([])
  const [commentText, setCommentText] = useState('')
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [editingCommentId, setEditingCommentId] = useState(null)
  const [editCommentText, setEditCommentText] = useState('')
  const movieComments = getCommentsByMovie(parseInt(id))

  const getAllMovies = () => {
  const stored = localStorage.getItem('cartoonix_movies')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return moviesData
    }
  }
  return moviesData
}


useEffect(() => {
  const allMovies = getAllMovies()

  const foundMovie = allMovies.find(
    m => m.id === parseInt(id)
  )

  if (!foundMovie) {
    navigate('/movies')
    return
  }

  setMovie(foundMovie)

  const similar = allMovies
    .filter(m =>
      m.id !== foundMovie.id &&
      m.genre.some(g => foundMovie.genre.includes(g))
    )
    .slice(0, 3)

  setSimilarMovies(similar)
}, [id])

  const handleFavoriteClick = () => {
    if (!user) {
      alert('Please login to add favorites')
      return
    }
    
    if (isFavorited(movie.id)) {
      const result = removeFromFavorites(movie.id)
      alert(result.message)
    } else {
      const result = addToFavorites(movie)
      alert(result.message)
    }
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault()
    
    const result = addComment(movie.id, commentText)
    if (result.success) {
      setCommentText('')
      alert(result.message)
    } else {
      alert(result.message)
    }
  }

  const handleEditComment = (commentId, currentText) => {
    setEditingCommentId(commentId)
    setEditCommentText(currentText)
  }

  const handleUpdateComment = (commentId) => {
    if (!editCommentText.trim()) {
      alert('Comment cannot be empty')
      return
    }

    const result = updateComment(commentId, editCommentText)
    if (result.success) {
      setEditingCommentId(null)
      setEditCommentText('')
      alert(result.message)
    } else {
      alert(result.message)
    }
  }

const handleDeleteComment = (commentId) => {
  if (window.confirm('Are you sure you want to delete this comment?')) {
    const result = deleteComment(movie.id, commentId)
    alert(result.message)
  }
}

  const handlePlay = () => {
    if (!user) {
      alert('Please login to watch')
      return
    }
    
    setIsPlaying(true)
    addToWatchHistory(movie, 0)
  }

  const simulateProgress = () => {
    if (progress < 100) {
      setProgress(prev => prev + 1)
    } else {
      setIsPlaying(false)
    }
  }

  useEffect(() => {
    let interval
    if (isPlaying) {
      interval = setInterval(simulateProgress, 100)
    }
    return () => clearInterval(interval)
  }, [isPlaying])

  if (!movie) return (
    <div className="text-center py-12">
      <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
      <p className="mt-4 text-gray-400">Loading movie...</p>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Movie Header */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Poster */}
        <div className="lg:w-1/3">
          <div className="relative">
            <img 
              src={movie.poster} 
              alt={movie.title}
              className="w-full rounded-2xl shadow-2xl"
            />
            <button
              onClick={handleFavoriteClick}
              className="absolute top-4 right-4 p-3 bg-black/70 rounded-full backdrop-blur-sm hover:bg-red-600 transition-colors"
              title={isFavorited(movie.id) ? "Remove from favorites" : "Add to favorites"}
            >
              {isFavorited(movie.id) ? '❤️' : '🤍'}
            </button>
          </div>
        </div>

        {/* Movie Info */}
        <div className="lg:w-2/3 space-y-6">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h1 className="text-4xl font-bold">{movie.title}</h1>
              <div className="px-4 py-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-full font-bold">
                ⭐ {movie.rating}
              </div>
            </div>
            <div className="flex items-center space-x-6 text-gray-400">
              <span>{movie.year}</span>
              <span>•</span>
              <span>{movie.duration}</span>
              <span>•</span>
              <span className="capitalize">{movie.type}</span>
              {movie.type === 'series' && (
                <>
                  <span>•</span>
                  <span>{movie.episodes} episodes</span>
                </>
              )}
            </div>
          </div>

          {/* Genre Tags */}
          <div className="flex flex-wrap gap-2">
            {movie.genre.map((genre, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-gray-800 rounded-lg font-medium"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xl font-bold mb-3">Description</h3>
            <p className="text-gray-300 leading-relaxed">{movie.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={handlePlay}
              disabled={isPlaying}
              className="px-8 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-bold hover:opacity-90 transition disabled:opacity-50 flex items-center gap-3"
            >
              <span>▶️</span>
              <span>{isPlaying ? 'Now Playing...' : 'Watch Now'}</span>
            </button>
            
        </div>
        </div>
      </div>

      {/* Video Player Section */}
      {isPlaying && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Now Playing: {movie.title}</h2>
            <button
              onClick={() => setIsPlaying(false)}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
            >
              Stop Playing
            </button>
          </div>
          
          {/* Simulated Video Player */}
          <div className="bg-black rounded-xl overflow-hidden border border-gray-800">
            <div className="aspect-video bg-linear-to-br from-purple-900/30 to-pink-900/30 relative">
              {/* YouTube Trailer */}
              {movie.trailer && (
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${movie.trailer}?autoplay=1&controls=1`}
                  title={movie.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0"
                ></iframe>
              )}
              
              {/* Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black to-transparent">
                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-linear-to-r from-purple-500 to-pink-500 transition-all"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-300 mt-2">
                  <span>{Math.floor(progress/10)}:{String(progress%10*6).padStart(2, '0')}</span>
                  <span>10:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comments Section */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Comments ({movieComments.length})</h2>
          <div className="text-gray-400">
            Join the discussion
          </div>
        </div>

        {/* Add Comment Form */}
        {user ? (
          <form onSubmit={handleCommentSubmit} className="space-y-4">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
              <label className="block text-sm font-medium mb-3">Add a Comment</label>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="What did you think of this cartoon?"
                rows="4"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
                maxLength="500"
                required
              ></textarea>
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm text-gray-400">
                  {500 - commentText.length} characters remaining
                </span>
                <button
                  type="submit"
                  className="px-6 py-2 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-medium hover:opacity-90 transition"
                >
                  Post Comment
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 text-center">
            <p className="text-gray-300 mb-3">Please login to comment</p>
            <Link
              to="/login"
              className="px-6 py-2 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-medium hover:opacity-90 transition inline-block"
            >
              Login to Comment
            </Link>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          {movieComments.length > 0 ? (
            movieComments.map((comment) => (
              <div key={comment.id} className="bg-gray-800/30 rounded-xl p-6 border border-gray-700/30">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-linear-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-lg">{comment.avatar || '👤'}</span>
                    </div>
                    <div>
                      <h4 className="font-bold">{comment.username}</h4>
                      <p className="text-sm text-gray-400">
                        {comment.date}
                        {comment.edited && <span className="ml-2 text-gray-500">(edited)</span>}
                      </p>
                    </div>
                  </div>
                  
                  {/* Comment Actions Menu */}
                  {user && (user.id === comment.userId || user.role === 'admin') && (
                    <div className="relative group">
                      <button className="text-gray-500 hover:text-gray-300 p-1">
                        ⋮
                      </button>
                      <div className="absolute right-0 top-full mt-1 bg-gray-900 border border-gray-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                        {editingCommentId === comment.id ? (
                          <div className="p-2">
                            <textarea
                              value={editCommentText}
                              onChange={(e) => setEditCommentText(e.target.value)}
                              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm mb-2"
                              rows="3"
                            />
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleUpdateComment(comment.id)}
                                className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-xs"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingCommentId(null)}
                                className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded text-xs"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEditComment(comment.id, comment.text)}
                              className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-800"
                            >
                              ✏️ Edit
                            </button>
                            <button
                              onClick={() => handleDeleteComment(comment.id)}
                              className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-800 text-red-400"
                            >
                              🗑️ Delete
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Comment Text */}
                {editingCommentId === comment.id ? (
                  <div className="mt-2 p-3 bg-gray-900/50 rounded-lg">
                    <p className="text-gray-400 text-sm mb-2">Editing comment...</p>
                  </div>
                ) : (
                  <p className="text-gray-300">{comment.text}</p>
                )}
                
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700/30">
                  <div className="flex space-x-4">
                    <button className="text-sm text-gray-400 hover:text-gray-300 flex items-center">
                      <span className="mr-1">👍</span>
                      <span>{comment.likes || 0}</span>
                    </button>
                    <button className="text-sm text-gray-400 hover:text-gray-300">
                      💬 Reply
                    </button>
                  </div>
                  <span className="text-xs text-gray-500">
                    Comment #{comment.id.toString().slice(-4)}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 bg-gray-800/30 rounded-xl">
              <div className="text-4xl mb-3">💬</div>
              <h3 className="text-xl font-bold mb-2">No comments yet</h3>
              <p className="text-gray-400">Be the first to share your thoughts!</p>
            </div>
          )}
        </div>
      </div>

      {/* Similar Movies */}
{similarMovies.map(similarMovie => (
  <div key={similarMovie.id} className="bg-gray-800/30 rounded-xl p-4 hover:bg-gray-800/50 transition-colors">
    <Link to={`/movie/${similarMovie.id}`} className="flex items-center space-x-4">
      <img 
        src={similarMovie.poster} 
        alt={similarMovie.title}
        className="w-20 h-20 object-cover rounded-lg"
      />
      <div>
        <h3 className="font-bold hover:text-purple-300">
          {similarMovie.title}
        </h3>
        <p className="text-sm text-gray-400 mt-1">
          {similarMovie.year} • ⭐ {similarMovie.rating}
        </p>
      </div>
    </Link>
  </div>
))}
        </div>
  )
}
export default MovieDetail