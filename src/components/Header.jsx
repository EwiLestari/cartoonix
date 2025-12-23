import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-700 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo dengan efek */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute -inset-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
              <div className="relative w-10 h-10 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold">🎬</span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Cartoonix
              </h1>
              <p className="text-xs text-gray-400">Stream Your Cartoons</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link 
              to="/" 
              className="px-4 py-2 rounded-lg hover:bg-gray-800/50 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              to="/movies" 
              className="px-4 py-2 rounded-lg hover:bg-gray-800/50 transition-colors font-medium"
            >
              Movies
            </Link>
            {user && (
              <Link 
                to="/favorites" 
                className="px-4 py-2 rounded-lg hover:bg-gray-800/50 transition-colors font-medium"
              >
                Favorites
              </Link>
            )}
            {isAdmin && (
              <Link 
                to="/admin" 
                className="px-4 py-2 rounded-lg hover:bg-gray-800/50 transition-colors font-medium"
              >
                Admin
              </Link>
            )}
{user && (
  <Link 
    to="/profile" 
    className="px-4 py-2 rounded-lg hover:bg-gray-800/50 transition-colors font-medium"
  >
    Profile
  </Link>
)}
          </nav>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="hidden md:block text-right">
                  <p className="text-sm font-medium">{user.username}</p>
                  <p className="text-xs text-gray-400 capitalize">{user.role}</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-linear-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <span className="text-sm">{user.username.charAt(0)}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-linear-to-r from-red-600 to-red-700 rounded-lg hover:opacity-90 transition font-medium shadow-lg"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-6 py-2 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg hover:opacity-90 transition font-medium shadow-lg hover:shadow-purple-500/25"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

