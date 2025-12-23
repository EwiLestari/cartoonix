import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Movies from '../pages/Movies'
import MovieDetail from '../pages/MovieDetail'
import Favorites from '../pages/Favorites'
import Login from '../pages/Login'
import NotFound from '../pages/NotFound'
import AdminDashboard from '../pages/admin/Dashboard'
import MoviesManage from '../pages/admin/MoviesManage'
import AddMovie from '../pages/admin/AddMovie'
import ProtectedRoute from './ProtectedRoute'
import AdminRoute from './AdminRoute'
import Profile from '../pages/Profile'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/movie/:id" element={<MovieDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={
  <ProtectedRoute>
    <Profile />
  </ProtectedRoute>
} />
      
      {/* Protected Routes */}
      <Route path="/favorites" element={
        <ProtectedRoute>
          <Favorites />
        </ProtectedRoute>
      } />
      
      {/* Admin Routes */}
      <Route path="/admin" element={
        <AdminRoute>
          <AdminDashboard />
        </AdminRoute>
      } />
      <Route path="/admin/movies" element={
        <AdminRoute>
          <MoviesManage />
        </AdminRoute>
      } />
      <Route path="/admin/movies/add" element={
        <AdminRoute>
          <AddMovie />
        </AdminRoute>
      } />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  )

}

export default AppRoutes