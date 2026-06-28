import React, { useState } from 'react'
import { useStore } from '../stores/authStore'
import { Header, Button, Card } from './Shared'
import '../styles/SupervisorApp.css'

const SupervisorApp = () => {
  const { user, logout } = useStore()
  const [agents, setAgents] = useState([])
  const [taskStats, setTaskStats] = useState({
    completed: 0,
    pending: 0,
    failed: 0
  })

  return (
    <div className="supervisor-app">
      <Header 
        title="Supervisor Dashboard" 
        subtitle={`Welcome, ${user?.name}`}
      />

      <div className="supervisor-container">
        <div className="stats-grid">
          <Card className="stat-card">
            <h3>Completed Tasks</h3>
            <p className="stat-number">{taskStats.completed}</p>
          </Card>
          <Card className="stat-card">
            <h3>Pending Tasks</h3>
            <p className="stat-number">{taskStats.pending}</p>
          </Card>
          <Card className="stat-card">
            <h3>Failed Tasks</h3>
            <p className="stat-number">{taskStats.failed}</p>
          </Card>
        </div>

        <Card className="agents-card">
          <h3>Team Members</h3>
          {agents.length === 0 ? (
            <p>No agents assigned.</p>
          ) : (
            <div className="agents-list">
              {agents.map(agent => (
                <div key={agent.id} className="agent-item">
                  <p><strong>{agent.name}</strong></p>
                  <p>Status: {agent.status}</p>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Button onClick={logout} variant="secondary">
          Logout
        </Button>
      </div>
    </div>
  )
}

export default SupervisorApp
