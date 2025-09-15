import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Marketplace from './pages/Marketplace'
import Creator from './pages/Creator'
import Upload from './pages/Upload'
import Collaborate from './pages/Collaborate'
import Profile from './pages/Profile'

function App() {
  return (
    <AppProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/creator/:id" element={<Creator />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/collaborate" element={<Collaborate />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </AppProvider>
  )
}

export default App