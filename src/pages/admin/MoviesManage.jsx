import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import moviesData from '../../data/movies.json'

const MoviesManage = () => {
  const { user, isAdmin } = useAuth()
  const [movies, setMovies] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    year: '',
    genre: '',
    rating: '',
    duration: '',
    description: '',
    type: 'movie',
    episodes: '1'
  })
  const [loading, setLoading] = useState(true) 

  useEffect(() => {
    const loadMovies = () => {
      const savedMovies = localStorage.getItem('cartoonix_movies')
      
      if (savedMovies) {
        try {
          const parsedMovies = JSON.parse(savedMovies)
          // Pastikan data adalah array dan tidak kosong
          if (Array.isArray(parsedMovies) && parsedMovies.length > 0) {
            setMovies(parsedMovies)
          } else {
            // Jika data tidak valid, gunakan default
            setMovies(moviesData)
            localStorage.setItem('cartoonix_movies', JSON.stringify(moviesData))
          }
        } catch (error) {
          console.error('Error parsing movies:', error)
          setMovies(moviesData)
          localStorage.setItem('cartoonix_movies', JSON.stringify(moviesData))
        }
      } else {
        // Jika localStorage kosong, gunakan default
        setMovies(moviesData)
        localStorage.setItem('cartoonix_movies', JSON.stringify(moviesData))
      }
      setLoading(false)
    }

    loadMovies()
    
    const handleStorageChange = (e) => {
      if (e.key === 'cartoonix_movies') {
        loadMovies()
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const saveMovies = (updatedMovies) => {
    setMovies(updatedMovies)
    localStorage.setItem('cartoonix_movies', JSON.stringify(updatedMovies))
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      const updatedMovies = movies.filter(movie => movie.id !== id)
      saveMovies(updatedMovies)
    }
  }

  const handleEdit = (movie) => {
    setEditingId(movie.id)
    setFormData({
      title: movie.title,
      year: movie.year,
      genre: Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre,
      rating: movie.rating,
      duration: movie.duration,
      description: movie.description,
      type: movie.type || 'movie',
      episodes: movie.episodes || '1'
    })
  }

  const handleUpdate = (id) => {
    const updatedMovies = movies.map(movie => {
      if (movie.id === id) {
        return {
          ...movie,
          title: formData.title,
          year: parseInt(formData.year),
          genre: formData.genre.split(',').map(g => g.trim()),
          rating: parseFloat(formData.rating),
          duration: formData.duration,
          description: formData.description,
          type: formData.type,
          episodes: parseInt(formData.episodes)
        }
      }
      return movie
    })
    
    saveMovies(updatedMovies)
    setEditingId(null)
    setFormData({
      title: '',
      year: '',
      genre: '',
      rating: '',
      duration: '',
      description: '',
      type: 'movie',
      episodes: '1'
    })
    
    alert('Movie updated successfully!')
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setFormData({
      title: '',
      year: '',
      genre: '',
      rating: '',
      duration: '',
      description: '',
      type: 'movie',
      episodes: '1'
    })
  }

  if (!user || !isAdmin) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
        <p className="text-gray-400">Admin access required</p>
      </div>
    )
  }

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Manage Movies</h1>
          <p className="text-gray-400">Add, edit, or remove cartoons from the library</p>
        </div>
        <Link
          to="/admin/movies/add"
          className="px-6 py-3 bg-pink-600 rounded-lg hover:opacity-90 transition font-medium"
        >
          + Add New Movie
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-4">
          <div className="text-2xl font-bold text-purple-400">{movies.length}</div>
          <div className="text-gray-400 text-sm">Total Movies</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4">
          <div className="text-2xl font-bold text-pink-400">
            {movies.filter(m => m.type === 'movie').length}
          </div>
          <div className="text-gray-400 text-sm">Movies</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4">
          <div className="text-2xl font-bold text-blue-400">
            {movies.filter(m => m.type === 'series').length}
          </div>
          <div className="text-gray-400 text-sm">Series</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4">
          <div className="text-2xl font-bold text-green-400">
            {movies.length > 0 
              ? (movies.reduce((sum, m) => sum + m.rating, 0) / movies.length).toFixed(1)
              : '0.0'
            }
          </div>
          <div className="text-gray-400 text-sm">Avg Rating</div>
        </div>
      </div>

      {/* Movies Table */}
      <div className="bg-gray-800/30 rounded-xl overflow-hidden border border-gray-700/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900/50">
              <tr>
                <th className="p-4 text-left">Movie</th>
                <th className="p-4 text-left">Year</th>
                <th className="p-4 text-left">Rating</th>
                <th className="p-4 text-left">Type</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {movies.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-8 text-gray-400">
                    No movies found. Add a new movie to get started.
                  </td>
                </tr>
              ) : (
                movies.map(movie => (
                  <tr key={movie.id} className="border-t border-gray-700/30 hover:bg-gray-800/20">
                    <td className="p-4">
                      {editingId === movie.id ? (
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({...formData, title: e.target.value})}
                          className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded"
                        />
                      ) : (
                        <div className="flex items-center space-x-3">
                          <img src={movie.poster} alt={movie.title} className="w-12 h-12 object-cover rounded" />
                          <div>
                            <div className="font-medium">{movie.title}</div>
                            <div className="text-sm text-gray-400">
                              {Array.isArray(movie.genre) ? movie.genre.slice(0, 2).join(', ') : movie.genre}
                            </div>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="p-4">
                      {editingId === movie.id ? (
                        <input
                          type="number"
                          value={formData.year}
                          onChange={(e) => setFormData({...formData, year: e.target.value})}
                          className="w-24 px-3 py-2 bg-gray-900 border border-gray-700 rounded"
                        />
                      ) : (
                        movie.year
                      )}
                    </td>
                    <td className="p-4">
                      {editingId === movie.id ? (
                        <input
                          type="number"
                          step="0.1"
                          value={formData.rating}
                          onChange={(e) => setFormData({...formData, rating: e.target.value})}
                          className="w-20 px-3 py-2 bg-gray-900 border border-gray-700 rounded"
                        />
                      ) : (
                        <span className="px-3 py-1 bg-gray-700 rounded-full">
                          ⭐ {movie.rating}
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      {editingId === movie.id ? (
                        <select
                          value={formData.type}
                          onChange={(e) => setFormData({...formData, type: e.target.value})}
                          className="px-3 py-2 bg-gray-900 border border-gray-700 rounded"
                        >
                          <option value="movie">Movie</option>
                          <option value="series">Series</option>
                        </select>
                      ) : (
                        <span className="capitalize">{movie.type}</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        {editingId === movie.id ? (
                          <>
                            <button
                              onClick={() => handleUpdate(movie.id)}
                              className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm"
                            >
                              Save
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded text-sm"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEdit(movie)}
                              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(movie.id)}
                              className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm"
                            >
                              Delete
                            </button>
                            <Link
                              to={`/movie/${movie.id}`}
                              className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded text-sm"
                            >
                              View
                            </Link>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700/50">
        <h3 className="font-bold mb-3">📋 Admin Instructions</h3>
        <ul className="space-y-2 text-sm text-gray-400">
          <li>• Click <span className="text-blue-400">Edit</span> to modify movie details inline</li>
          <li>• Click <span className="text-red-400">Delete</span> to remove a movie</li>
          <li>• Click <span className="text-purple-400">+ Add New Movie</span> to create a new entry</li>
          <li>• Changes are saved to your browser's local storage</li>
        </ul>
      </div>
    </div>
  )
}

export default MoviesManage