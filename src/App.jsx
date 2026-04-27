import React from 'react'
import { Routes, Route } from 'react-router-dom'
import VQIStateCommandCenter from './pages/state/VQIStateCommandCenter'
import VQIMentorDashboard from './pages/LGA/VQILGAMentorDashboard'
import VQIFacilityTeamDashboard from './pages/facility/VQIFacilityTeamDashboard'
function App() {
  return (
    <Routes>
      {/* Set VQI State Command Center as the root page */}
      <Route path="/" element={<VQIStateCommandCenter />} />
      <Route path="/state" element={<VQIStateCommandCenter />} />
      <Route path="/mentor" element={<VQIMentorDashboard/>}/>
      <Route path="/facility" element={<VQIFacilityTeamDashboard/>}/>
    </Routes>
  )
}

export default App