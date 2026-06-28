import React, { useState } from 'react'
import { useStore } from '../stores/authStore'
import { Header, Button, Card } from './Shared'
import '../styles/AHODApp.css'

const AHODApp = () => {
  const { user, logout } = useStore()
  const [executiveStats, setExecutiveStats] = useState({
    totalDepartments: 0,
    totalEmployees: 0,
    companyRevenue: 0
  })

  return (
    <div className="ahod-app">
      <Header 
        title="Assistant Head of Department Dashboard" 
        subtitle={`Welcome, ${user?.name}`}
      />

      <div className="ahod-container">
        <div className="stats-grid">
          <Card className="stat-card">
            <h3>Total Departments</h3>
            <p className="stat-number">{executiveStats.totalDepartments}</p>
          </Card>
          <Card className="stat-card">
            <h3>Total Employees</h3>
            <p className="stat-number">{executiveStats.totalEmployees}</p>
          </Card>
          <Card className="stat-card">
            <h3>Company Revenue</h3>
            <p className="stat-number">${executiveStats.companyRevenue}</p>
          </Card>
        </div>

        <Card>
          <h3>Executive Overview</h3>
          <p>Company-wide analytics and strategic reports will be displayed here.</p>
        </Card>

        <Button onClick={logout} variant="secondary">
          Logout
        </Button>
      </div>
    </div>
  )
}

export default AHODApp
