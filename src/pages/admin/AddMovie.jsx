import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import moviesData from '../../data/movies.json' // TAMBAHKAN IMPORT INI

const AddMovie = () => {
  const { user, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    year: '',
    genre: '',
    rating: '',
    duration: '',
    description: '',
    poster: '',
    trailer: '',
    type: 'movie',
    episodes: '1'
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.year) newErrors.year = 'Year is required'
    if (formData.year < 1900 || formData.year > 2025) newErrors.year = 'Year must be between 1900-2025'
    if (!formData.genre.trim()) newErrors.genre = 'At least one genre is required'
    if (!formData.rating) newErrors.rating = 'Rating is required'
    if (formData.rating < 0 || formData.rating > 10) newErrors.rating = 'Rating must be 0-10'
    if (!formData.duration.trim()) newErrors.duration = 'Duration is required'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    if (formData.type === 'series' && (!formData.episodes || formData.episodes < 1)) {
      newErrors.episodes = 'Number of episodes is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    // PERBAIKAN: Ambil data dari localStorage, jika kosong gunakan data default
    const savedMovies = localStorage.getItem('cartoonix_movies')
    const existingMovies = savedMovies ? JSON.parse(savedMovies) : moviesData
    
    // Create new movie
    const newMovie = {
      id: Date.now(),
      title: formData.title,
      year: parseInt(formData.year),
      genre: formData.genre.split(',').map(g => g.trim()),
      rating: parseFloat(formData.rating),
      duration: formData.duration,
      description: formData.description,
      poster: formData.poster || 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&auto=format&fit=crop&q=80',
      trailer: formData.trailer || 'kP9TfCWaQT4',
      type: formData.type,
      episodes: formData.type === 'series' ? parseInt(formData.episodes) : 1,
      comments: []
    }

    // Save to localStorage
    const updatedMovies = [...existingMovies, newMovie]
    localStorage.setItem('cartoonix_movies', JSON.stringify(updatedMovies))
    
    alert('Movie added successfully!')
    navigate('/admin/movies')
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  if (!user || !isAdmin) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
        <p className="text-gray-400">Admin access required</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Add New Movie</h1>
        <p className="text-gray-400">Fill in the details below to add a new cartoon to the library</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700/50">
          <h2 className="text-xl font-bold mb-6">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-gray-900 border ${errors.title ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                placeholder="Enter movie title"
              />
              {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
            </div>

            {/* Year */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Release Year <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                min="1900"
                max="2025"
                className={`w-full px-4 py-3 bg-gray-900 border ${errors.year ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                placeholder="2024"
              />
              {errors.year && <p className="text-red-400 text-sm mt-1">{errors.year}</p>}
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Rating (0-10) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                step="0.1"
                min="0"
                max="10"
                className={`w-full px-4 py-3 bg-gray-900 border ${errors.rating ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                placeholder="8.5"
              />
              {errors.rating && <p className="text-red-400 text-sm mt-1">{errors.rating}</p>}
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Duration <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-gray-900 border ${errors.duration ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                placeholder="1h 30m or 22m/episode"
              />
              {errors.duration && <p className="text-red-400 text-sm mt-1">{errors.duration}</p>}
            </div>
          </div>
        </div>

        {/* Genre & Type */}
        <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700/50">
          <h2 className="text-xl font-bold mb-6">Genre & Type</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Genre */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Genre <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-gray-900 border ${errors.genre ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                placeholder="Comedy, Adventure, Fantasy (separate with commas)"
              />
              {errors.genre && <p className="text-red-400 text-sm mt-1">{errors.genre}</p>}
              <p className="text-gray-400 text-sm mt-2">
                Separate multiple genres with commas
              </p>
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Type <span className="text-red-400">*</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              >
                <option value="movie">Movie</option>
                <option value="series">TV Series</option>
              </select>
            </div>
          </div>

          {/* Episodes (if series) */}
          {formData.type === 'series' && (
            <div className="mt-6">
              <label className="block text-sm font-medium mb-2">
                Number of Episodes <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                name="episodes"
                value={formData.episodes}
                onChange={handleChange}
                min="1"
                className={`w-full md:w-48 px-4 py-3 bg-gray-900 border ${errors.episodes ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                placeholder="24"
              />
              {errors.episodes && <p className="text-red-400 text-sm mt-1">{errors.episodes}</p>}
            </div>
          )}
        </div>

        {/* Description */}
        <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700/50">
          <h2 className="text-xl font-bold mb-6">Description</h2>
          <div>
            <label className="block text-sm font-medium mb-2">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="6"
              className={`w-full px-4 py-3 bg-gray-900 border ${errors.description ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none`}
              placeholder="Enter movie description..."
            ></textarea>
            {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
          </div>
        </div>

        {/* Media URLs (Optional) */}
        <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700/50">
          <h2 className="text-xl font-bold mb-6">Media URLs (Optional)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Poster Image URL</label>
              <input
                type="url"
                name="poster"
                value={formData.poster}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                placeholder="https://example.com/poster.jpg"
              />
              <p className="text-gray-400 text-sm mt-2">
                Leave empty for default image
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">YouTube Trailer ID</label>
              <input
                type="text"
                name="trailer"
                value={formData.trailer}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                placeholder="kP9TfCWaQT4"
              />
              <p className="text-gray-400 text-sm mt-2">
                YouTube video ID (from URL)
              </p>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-between items-center pt-6">
          <button
            type="button"
            onClick={() => navigate('/admin/movies')}
            className="px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-linesr-to-r from-purple-600 to-pink-600 hover:opacity-90 rounded-lg font-medium transition-all"
          >
            Add Movie
          </button>
        </div>
      </form>

      {/* Demo Note */}
      <div className="mt-8 p-6 bg-gray-800/30 rounded-xl border border-gray-700/50">
        <h3 className="font-bold mb-2">💡 Note</h3>
        <p className="text-sm text-gray-400">
          Movies are saved to your browser's local storage. In a real application, 
          this would connect to a backend API.
        </p>
      </div>
    </div>
  )
}

export default AddMovie