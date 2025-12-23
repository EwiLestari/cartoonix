import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

const Profile = () => {
const { user, logout, updateUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    avatar: '👤',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  // Load user data when component mounts
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || '',
        email: user.email || '',
        avatar: user.avatar || '👤',
        password: '',
        confirmPassword: ''
      })
    }
  }, [user])

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required'
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (formData.password) {
      if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters'
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

const handleSave = () => {
  if (!validateForm()) return

  const updatedData = {
    username: formData.username,
    email: formData.email,
    avatar: formData.avatar
  }

  // kalau user isi password
  if (formData.password) {
    updatedData.password = formData.password
  }

  const result = updateUser(updatedData)

  if (result.success) {
    setMessage('Profile updated successfully!')
    setIsEditing(false)
  }
}

  const handleCancel = () => {
    setFormData({
      username: user.username || '',
      email: user.email || '',
      avatar: user.avatar || '👤',
      password: '',
      confirmPassword: ''
    })
    setErrors({})
    setIsEditing(false)
    setMessage('')
  }

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      localStorage.removeItem('cartoonix_user')
      localStorage.removeItem('cartoonix_favorites')
      localStorage.removeItem('cartoonix_watch_history')
      
      window.location.href = '/'
    }
  }

  const handleAvatarSelect = (avatar) => {
    setFormData({ ...formData, avatar })
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 mx-auto mb-6 bg-linear-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
          <span className="text-3xl">🔒</span>
        </div>
        <h2 className="text-2xl font-bold mb-4">Login Required</h2>
        <p className="text-gray-400 mb-6">Please login to view your profile</p>
        <a
          href="/login"
          className="px-6 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-medium hover:opacity-90 transition inline-block"
        >
          Go to Login
        </a>
      </div>
    )
  }

  const avatars = ['👤', '👨', '👩', '🧑', '👦', '👧', '🎨', '🎭', '🎬', '🌟']


  const [favoriteCount, setFavoriteCount] = useState(0)
const [watchCount, setWatchCount] = useState(0)
const [commentCount, setCommentCount] = useState(0)
useEffect(() => {
  if (!user) return

  const favorites = JSON.parse(
    localStorage.getItem(`cartoonix_favorites_${user.id}`) || '[]'
  )
  setFavoriteCount(favorites.length)

  const watched = JSON.parse(
    localStorage.getItem(`cartoonix_watch_${user.id}`) || '[]'
  )
  setWatchCount(watched.length)

  const comments = JSON.parse(
    localStorage.getItem('cartoonix_comments') || '{}'
  )

  const myComments = Object.values(comments)
    .flat()
    .filter(c => c.userId === user.id)

  setCommentCount(myComments.length)
}, [user])

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Profile</h1>
        <p className="text-gray-400">Manage your account information and preferences</p>
      </div>

      {/* Success Message */}
      {message && (
        <div className="mb-6 p-4 bg-green-900/30 border border-green-700/50 rounded-lg text-green-300">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700/50 sticky top-24">
            {/* Avatar */}
            <div className="text-center mb-6">
              <div className="w-32 h-32 mx-auto mb-4 bg-linear-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-5xl">
                {formData.avatar}
              </div>
              <h2 className="text-xl font-bold">{user.username}</h2>
              <p className="text-gray-400 capitalize">{user.role}</p>
              <p className="text-sm text-gray-400 mt-1">Member since {user.joinedDate || '2024'}</p>
            </div>

            {/* Stats */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center py-2 border-b border-gray-700/30">
                <span className="text-gray-400">Account Type</span>
                <span className="capitalize px-3 py-1 bg-gray-700 rounded-full text-sm">
                  {user.role}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-700/30">
                <span className="text-gray-400">Status</span>
                <span className="text-green-400 font-medium">Active</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-700/30">
                <span className="text-gray-400">Last Login</span>
                <span className="text-gray-300">Today</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    className="w-full py-3 bg-linear-to-r from-green-600 to-emerald-600 rounded-lg font-medium hover:opacity-90 transition"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={handleCancel}
                    className="w-full py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="w-full py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-medium hover:opacity-90 transition"
                >
                  Edit Profile
                </button>
              )}
              
              <button
                onClick={logout}
                className="w-full py-3 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded-lg font-medium transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700/50">
            <h2 className="text-xl font-bold mb-6">Account Information</h2>

            <div className="space-y-6">
              {/* Username */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Username <span className="text-red-400">*</span>
                </label>
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      className={`w-full px-4 py-3 bg-gray-900 border ${errors.username ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                    />
                    {errors.username && (
                      <p className="text-red-400 text-sm mt-1">{errors.username}</p>
                    )}
                  </>
                ) : (
                  <div className="px-4 py-3 bg-gray-900 rounded-lg border border-gray-700">
                    {user.username}
                  </div>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address <span className="text-red-400">*</span>
                </label>
                {isEditing ? (
                  <>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className={`w-full px-4 py-3 bg-gray-900 border ${errors.email ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                    )}
                  </>
                ) : (
                  <div className="px-4 py-3 bg-gray-900 rounded-lg border border-gray-700">
                    {user.email || 'Not set'}
                  </div>
                )}
              </div>

              {isEditing && (
                <div>
                  <label className="block text-sm font-medium mb-3">
                    Choose Avatar
                  </label>
                  <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                    {avatars.map((avatar, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleAvatarSelect(avatar)}
                        className={`w-12 h-12 rounded-full text-2xl flex items-center justify-center transition ${
                          formData.avatar === avatar
                            ? 'bg-linear-to-r from-purple-600 to-pink-600'
                            : 'bg-gray-700 hover:bg-gray-600'
                        }`}
                      >
                        {avatar}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isEditing && (
                <div className="space-y-4 pt-4 border-t border-gray-700/30">
                  <h3 className="font-medium">Change Password (Optional)</h3>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">New Password</label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className={`w-full px-4 py-3 bg-gray-900 border ${errors.password ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                      placeholder="Leave empty to keep current password"
                    />
                    {errors.password && (
                      <p className="text-red-400 text-sm mt-1">{errors.password}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      className={`w-full px-4 py-3 bg-gray-900 border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-700'} rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none`}
                      placeholder="Confirm new password"
                    />
                    {errors.confirmPassword && (
                      <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-6 border-t border-red-900/30">
                <h3 className="text-lg font-bold text-red-400 mb-4">Danger Zone</h3>
                <div className="space-y-3">
                  <button
                    onClick={handleDeleteAccount}
                    className="w-full py-3 bg-red-600/10 border border-red-600/30 text-red-400 hover:bg-red-600/20 rounded-lg font-medium transition"
                  >
                    Delete My Account
                  </button>
                  <p className="text-sm text-gray-400">
                    This will permanently delete your account and all associated data.
                    This action cannot be undone.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* User Stats */}
<div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
  <div className="bg-gray-800/30 rounded-xl p-4">
    <div className="text-2xl font-bold text-purple-400">
      {favoriteCount}
    </div>
    <div className="text-gray-400 text-sm">Favorites</div>
  </div>

  <div className="bg-gray-800/30 rounded-xl p-4">
    <div className="text-2xl font-bold text-pink-400">
      {watchCount}
    </div>
    <div className="text-gray-400 text-sm">Watched</div>
  </div>

  <div className="bg-gray-800/30 rounded-xl p-4">
    <div className="text-2xl font-bold text-blue-400">
      {commentCount}
    </div>
    <div className="text-gray-400 text-sm">Comments</div>
  </div>
</div>
        </div>
      </div>
    </div>
  )
}
export default Profile