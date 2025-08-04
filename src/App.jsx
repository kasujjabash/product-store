import { useState } from 'react'
import './App.css'
import './styles/main.css'
import './styles/auth.css'
import Header from './components/header'
import Footer from './components/footer'
import Home from './pages/index'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Product from './pages/Product'
import ProtectedRoute from './components/ProtectedRoute'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

/**
 * Main App Component
 * Sets up routing with authentication protection
 * Products and individual product pages require login
 */
function App() {
  return (
    <BrowserRouter>
      <div className='app-container'>
        <Header />
        <main className='main-content'>
          <Routes>
            {/* Protected Routes - Require Authentication */}
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/product/:id" 
              element={
                <ProtectedRoute>
                  <Product />
                </ProtectedRoute>
              } 
            />
            
            {/* Public Routes - No Authentication Required */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
