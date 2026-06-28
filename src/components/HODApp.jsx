import React, { useState } from 'react'
import { useStore } from '../stores/authStore'
import { Header, Button, Card } from './Shared'
import '../styles/HODApp.css'

const HODApp = () => {
  const { user, logout } = useStore()
  const [departmentStats, setDepartmentStats] = useState({
    totalEmployees: 0,
    activeProjects: 0,
    departmentRevenue: 0
  })

  return (
    <div className="hod-app">
      <Header 
        title="Head of Department Dashboard" 
        subtitle={`Welcome, ${user?.name}`}
      />

      <div className="hod-container">
        <div className="stats-grid">
          <Card className="stat-card">
            <h3>Total Employees</h3>
            <p className="stat-number">{departmentStats.totalEmployees}</p>
          </Card>
          <Card className="stat-card">
            <h3>Active Projects</h3>
            <p className="stat-number">{departmentStats.activeProjects}</p>
          </Card>
          <Card className="stat-card">
            <h3>Department Revenue</h3>
            <p className="stat-number">${departmentStats.departmentRevenue}</p>
          </Card>
        </div>

        <Card>
          <h3>Department Reports</h3>
          <p>Comprehensive department analytics and reports will be displayed here.</p>
        </Card>

        <Button onClick={logout} variant="secondary">
          Logout
        </Button>
      </div>
    </div>
  )
}

export default HODApp
