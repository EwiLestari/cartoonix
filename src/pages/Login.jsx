import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'



const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [error, setError] = useState('')
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (isRegister) {
      if (!username || !email || !password) {
        setError('All fields are required')
        return
      }
      const result = register(username, email, password)
      if (result.success) {
        alert('Registration successful!')
        navigate('/')
      } else {
        setError(result.message || 'Registration failed')
      }
    } else {
      const result = login(username, password)
      if (result.success) {
        alert('Login successful!')
        navigate('/')
      } else {
        setError('Invalid username or password')
      }
    }
  }

  return (
    <div className="max-w-md mx-auto">
      {/* Decorative background */}
      <div className="relative mb-8">
        <div className="absolute -inset-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-30"></div>
        <div className="relative bg-white dark:bg-gray-800 rounded-lg p-8 shadow-xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-linear-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <span className="text-2xl text-white">🎬</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              {isRegister ? 'Join Cartoonix' : 'WELCOME '}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {isRegister ? 'Create your account to start watching' : 'Sign in to your account'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg text-red-700 dark:text-red-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-gray-300">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-gray-900 dark:text-white"
                placeholder="Enter username"
                required
              />
            </div>
            
            {isRegister && (
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-gray-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-gray-900 dark:text-white"
                  placeholder="you@example.com"
                  required
                />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-gray-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition text-gray-900 dark:text-white"
                placeholder="••••••••"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-bold hover:opacity-90 transition text-white"
            >
              {isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition"
            >
              {isRegister 
                ? 'Already have an account? Sign in' 
                : "Don't have an account? Sign up"}
            </button>
          </div>

          {/* Demo Accounts */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h4 className="text-sm font-medium mb-3 text-gray-600 dark:text-gray-400">Demo Accounts:</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between bg-gray-100 dark:bg-gray-900/50 p-2 rounded">
                <span className="text-gray-700 dark:text-gray-300">Admin:</span>
                <span className="font-mono text-gray-900 dark:text-white">admin / admin123</span>
              </div>
              <div className="flex justify-between bg-gray-100 dark:bg-gray-900/50 p-2 rounded">
                <span className="text-gray-700 dark:text-gray-300">User:</span>
                <span className="font-mono text-gray-900 dark:text-white">user / user123</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 dark:text-gray-500 text-sm">
        <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
      </div>
    </div>
  )
}

export default Login