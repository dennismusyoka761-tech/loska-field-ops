import React, { useState } from 'react'
import { useStore } from '../stores/authStore'
import { Header, Button, Card } from './Shared'
import '../styles/RegionalManagerApp.css'

const RegionalManagerApp = () => {
  const { user, logout } = useStore()
  const [regions, setRegions] = useState([])
  const [regionalStats, setRegionalStats] = useState({
    branches: 0,
    agents: 0,
    totalRevenue: 0
  })

  return (
    <div className="regional-manager-app">
      <Header 
        title="Regional Manager Dashboard" 
        subtitle={`Welcome, ${user?.name}`}
      />

      <div className="regional-manager-container">
        <div className="stats-grid">
          <Card className="stat-card">
            <h3>Branches</h3>
            <p className="stat-number">{regionalStats.branches}</p>
          </Card>
          <Card className="stat-card">
            <h3>Active Agents</h3>
            <p className="stat-number">{regionalStats.agents}</p>
          </Card>
          <Card className="stat-card">
            <h3>Total Revenue</h3>
            <p className="stat-number">${regionalStats.totalRevenue}</p>
          </Card>
        </div>

        <Card>
          <h3>Regional Overview</h3>
          <p>Regional performance and analytics will be displayed here.</p>
        </Card>

        <Button onClick={logout} variant="secondary">
          Logout
        </Button>
      </div>
    </div>
  )
}

export default RegionalManagerApp
