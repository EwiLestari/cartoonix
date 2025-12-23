import React, {createContext,useState, useContext, useEffect} from 'react'

const USERS_KEY = 'cartoonix_users'
const CURRENT_USER_KEY = 'cartoonix_user'
const COMMENTS_KEY = 'cartoonix_comments'
const AuthContext = createContext()
export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  /* ---------- STATE ---------- */
  const [user, setUser] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [watchHistory, setWatchHistory] = useState([])
  const [comments, setComments] = useState({})
  const [loading, setLoading] = useState(true)
  const [commentsLoaded, setCommentsLoaded] = useState(false)

  
  useEffect(() => {
    const savedComments = localStorage.getItem(COMMENTS_KEY)
    setComments(savedComments ? JSON.parse(savedComments) : {})
    setCommentsLoaded(true)

    // load current user
    const savedUser = localStorage.getItem(CURRENT_USER_KEY)
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser)
      setUser(parsedUser)

      const fav = localStorage.getItem(
        `cartoonix_favorites_${parsedUser.id}`
      )
      setFavorites(fav ? JSON.parse(fav) : [])

      const history = localStorage.getItem(
        `cartoonix_watch_${parsedUser.id}`
      )
      setWatchHistory(history ? JSON.parse(history) : [])
    }

    setLoading(false)
  }, [])

  /* =================================================
     SAVE FAVORITES (PER USER)
  ================================================= */
  useEffect(() => {
    if (!user) return
    localStorage.setItem(
      `cartoonix_favorites_${user.id}`,
      JSON.stringify(favorites)
    )
  }, [favorites, user])

  useEffect(() => {
    if (!user) return
    localStorage.setItem(
      `cartoonix_watch_${user.id}`,
      JSON.stringify(watchHistory)
    )
  }, [watchHistory, user])

  useEffect(() => {
    if (!commentsLoaded) return
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments))
  }, [comments, commentsLoaded])

  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || []

    const foundUser = users.find(
      u => u.username === username && u.password === password
    )

    if (!foundUser) {
      return { success: false, message: 'Username / password salah' }
    }

    setUser(foundUser)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(foundUser))

    const fav = localStorage.getItem(
      `cartoonix_favorites_${foundUser.id}`
    )
    setFavorites(fav ? JSON.parse(fav) : [])

    const history = localStorage.getItem(
      `cartoonix_watch_${foundUser.id}`
    )
    setWatchHistory(history ? JSON.parse(history) : [])

    return { success: true }
  }

    //  AUTH - REGISTER
  const register = (username, email, password) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || []

    if (!username || !email || !password) {
      return { success: false, message: 'Semua field wajib diisi' }
    }

    if (users.some(u => u.username === username)) {
      return { success: false, message: 'Username sudah terdaftar' }
    }

    const newUser = {
      id: Date.now(),
      username,
      email,
      password, // demo only
      role: 'user',
      avatar: '👤',
      joinedDate: new Date().toISOString().split('T')[0]
    }

    users.push(newUser)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))

    setUser(newUser)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser))

    setFavorites([])
    setWatchHistory([])

    return { success: true }
  }
  const updateUser = (updatedData) => {
  if (!user) return { success: false }

  const users = JSON.parse(localStorage.getItem(USERS_KEY)) || []

  const updatedUsers = users.map(u =>
    u.id === user.id ? { ...u, ...updatedData } : u
  )

  const updatedUser = { ...user, ...updatedData }

  localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers))
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser))

  setUser(updatedUser)

  return { success: true }
}


      // LOGOUT
  const logout = () => {
    setUser(null)
    setFavorites([])
    setWatchHistory([])
    localStorage.removeItem(CURRENT_USER_KEY)
  }

    //  DELETE ACCOUNT
  const deleteAccount = () => {
    if (!user) return { success: false }

    localStorage.removeItem(`cartoonix_favorites_${user.id}`)
    localStorage.removeItem(`cartoonix_watch_${user.id}`)
    localStorage.removeItem(CURRENT_USER_KEY)

    setUser(null)
    setFavorites([])
    setWatchHistory([])

    return { success: true }
  }

    //  FAVORITES
  const addToFavorites = (movie) => {
    if (!user) return { success: false }
    if (favorites.some(f => f.id === movie.id)) return { success: false }

    setFavorites([...favorites, movie])
    return { success: true }
  }

const removeFromFavorites = (movieId) => {
  setFavorites(prev =>
    prev.filter(f => f.id !== movieId)
  )
  return { success: true }
}
  const clearFavorites = () => {
  setFavorites([])
}


  const isFavorited = (movieId) => {
    return favorites.some(f => f.id === movieId)
  }

  const toggleFavorite = (movie) => {
    return isFavorited(movie.id)
      ? removeFromFavorites(movie.id)
      : addToFavorites(movie)
  }

  /* =================================================
     WATCH HISTORY
  ================================================= */
  const addToWatchHistory = (movie, progress = 0) => {
    if (!user) return

    const item = {
      movieId: movie.id,
      title: movie.title,
      poster: movie.poster,
      progress,
      lastUpdated: Date.now()
    }

    setWatchHistory([
      item,
      ...watchHistory.filter(h => h.movieId !== movie.id)
    ].slice(0, 20))
  }

  const addComment = (movieId, text) => {
    if (!user || !text.trim()) return { success: false }

    const newComment = {
      id: Date.now(),
      movieId,
      userId: user.id,
      username: user.username,
      role: user.role,
      text: text.trim(),
      createdAt: new Date().toISOString()
    }

    setComments(prev => ({
      ...prev,
      [movieId]: [...(prev[movieId] || []), newComment]
    }))

    return { success: true }
  }

  const getCommentsByMovie = (movieId) => {
    return comments[movieId] || []
  }

const deleteComment = (movieId, commentId) => {
  if (!user) return { success: false }

  const movieComments = comments[movieId] || []
  const target = movieComments.find(c => c.id === commentId)
  if (!target) return { success: false }

  // hanya pemilik komentar atau admin
  if (target.userId !== user.id && user.role !== 'admin') {
    return { success: false }
  }

  // hapus comment
  const updatedComments = movieComments.filter(
    c => c.id !== commentId
  )

  setComments(prev => ({
    ...prev,
    [movieId]: updatedComments
  }))

  return { success: true }
}


    //  CONTEXT VALUE
  return (
    <AuthContext.Provider value={{
      user,
      favorites,
      watchHistory,
      loading,

      login,
      register,
      logout,
      deleteAccount,
      updateUser,

      addToFavorites,
      removeFromFavorites,
      toggleFavorite,
      isFavorited,
      clearFavorites,

      addToWatchHistory,

      addComment,
      deleteComment,
      getCommentsByMovie,

      isAdmin: user?.role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  )
}
