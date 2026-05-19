import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import CommunityPage from './pages/CommunityPage'
import PostDetailPage from './pages/PostDetailPage'
import NewsDetailPage from './pages/NewsDetailPage'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans max-w-[480px] mx-auto shadow-xl">
      <Header />
      <Navigation />
      <main className="bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/community/post/:id" element={<PostDetailPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
