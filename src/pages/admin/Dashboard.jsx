import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()

  const [totalMovies, setTotalMovies] = useState(0)
  const [totalUsers, setTotalUsers] = useState(0)
  const [totalComments, setTotalComments] = useState(0)

  useEffect(() => {
    // USERS
    const users = JSON.parse(localStorage.getItem('cartoonix_users')) || []
    setTotalUsers(users.length)

    // MOVIES
    const movies = JSON.parse(localStorage.getItem('cartoonix_movies')) || []
    setTotalMovies(movies.length)

    // COMMENTS (GLOBAL)
    const comments = JSON.parse(localStorage.getItem('cartoonix_comments')) || {}
    const commentCount = Object.values(comments).flat().length
    setTotalComments(commentCount)
  }, [])

  if (!user || user.role !== 'admin') {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
        <p className="text-gray-400">Admin access required</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-400">Welcome back, {user.username}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-linear-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-6 border border-purple-500/20">
          <div className="text-3xl font-bold mb-2">{totalMovies}</div>
          <div className="text-gray-300 font-medium">Total Movies</div>
        </div>

        <div className="bg-linear-to-br from-blue-900/30 to-cyan-900/30 rounded-xl p-6 border border-blue-500/20">
          <div className="text-3xl font-bold mb-2">{totalUsers}</div>
          <div className="text-gray-300 font-medium">Total Users</div>
        </div>

        <div className="bg-linear-to-br from-green-900/30 to-emerald-900/30 rounded-xl p-6 border border-green-500/20">
          <div className="text-3xl font-bold mb-2">{totalComments}</div>
          <div className="text-gray-300 font-medium">Comments</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/admin/movies"
            className="bg-gray-800 hover:bg-gray-700 rounded-xl p-6 transition-colors"
          >
            <h3 className="font-bold text-lg">🎬 Manage Movies</h3>
            <p className="text-sm text-gray-400">Add, edit, remove cartoons</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
