import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()

  // ⏳ Tunggu AuthProvider selesai baca localStorage
  if (loading) {
    return null // atau spinner
  }

  // ❌ Belum login
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // ✅ Sudah login
  return children
}

export default ProtectedRoute
