import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import CreatorProfile from './pages/CreatorProfile'
import ContentUpload from './pages/ContentUpload'
import Marketplace from './pages/Marketplace'
import Collaborations from './pages/Collaborations'
import Analytics from './pages/Analytics'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile/:creatorId" element={<CreatorProfile />} />
          <Route path="/upload" element={<ContentUpload />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/collaborations" element={<Collaborations />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App