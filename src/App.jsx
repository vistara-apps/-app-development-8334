import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import AppShell from './components/layout/AppShell'
import Dashboard from './pages/Dashboard'
import Services from './pages/Services'
import AIComponents from './pages/AIComponents'
import Deployments from './pages/Deployments'
import Settings from './pages/Settings'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/services" element={<Services />} />
          <Route path="/ai-components" element={<AIComponents />} />
          <Route path="/deployments" element={<Deployments />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App