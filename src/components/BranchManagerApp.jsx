import React, { useState } from 'react'
import { useStore } from '../stores/authStore'
import { Header, Button, Card } from './Shared'
import '../styles/BranchManagerApp.css'

const BranchManagerApp = () => {
  const { user, logout } = useStore()
  const [branches, setBranches] = useState([])
  const [branchStats, setBranchStats] = useState({
    activeOperations: 0,
    completedToday: 0,
    revenue: 0
  })

  return (
    <div className="branch-manager-app">
      <Header 
        title="Branch Manager Dashboard" 
        subtitle={`Welcome, ${user?.name}`}
      />

      <div className="branch-manager-container">
        <div className="stats-grid">
          <Card className="stat-card">
            <h3>Active Operations</h3>
            <p className="stat-number">{branchStats.activeOperations}</p>
          </Card>
          <Card className="stat-card">
            <h3>Completed Today</h3>
            <p className="stat-number">{branchStats.completedToday}</p>
          </Card>
          <Card className="stat-card">
            <h3>Revenue</h3>
            <p className="stat-number">${branchStats.revenue}</p>
          </Card>
        </div>

        <Card>
          <h3>Branch Performance</h3>
          <p>Performance metrics and reports will be displayed here.</p>
        </Card>

        <Button onClick={logout} variant="secondary">
          Logout
        </Button>
      </div>
    </div>
  )
}

export default BranchManagerApp
