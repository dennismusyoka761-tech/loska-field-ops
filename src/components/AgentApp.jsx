import React, { useState } from 'react'
import { useStore } from '../stores/authStore'
import BarcodeScanner from './BarcodeScanner'
import { Header, Button, Card, Input, Select } from './Shared'
import '../styles/AgentApp.css'

const AgentApp = () => {
  const { user, logout } = useStore()
  const [tasks, setTasks] = useState([])
  const [currentTask, setCurrentTask] = useState(null)
  const [scanMode, setScanMode] = useState(false)
  const [taskStatus, setTaskStatus] = useState('pending')

  const handleScan = (barcodeValue) => {
    console.log('Scanned barcode:', barcodeValue)
    // Process barcode scan
    setScanMode(false)
  }

  const handleCompleteTask = (taskId) => {
    // Update task status
    console.log('Task completed:', taskId)
  }

  return (
    <div className="agent-app">
      <Header 
        title="Field Agent Dashboard" 
        subtitle={`Welcome, ${user?.name}`}
      />

      <div className="agent-container">
        <div className="agent-sidebar">
          <Card>
            <h3>Quick Actions</h3>
            <Button onClick={() => setScanMode(!scanMode)} variant="primary">
              {scanMode ? 'Cancel Scan' : 'Start Scan'}
            </Button>
            <Button onClick={logout} variant="secondary" className="mt-3">
              Logout
            </Button>
          </Card>
        </div>

        <div className="agent-main">
          {scanMode ? (
            <Card className="scanner-card">
              <h3>Barcode Scanner</h3>
              <BarcodeScanner 
                onScan={handleScan}
                active={scanMode}
              />
            </Card>
          ) : (
            <Card>
              <h3>Active Tasks</h3>
              {tasks.length === 0 ? (
                <p>No active tasks. Please check back later.</p>
              ) : (
                <div className="task-list">
                  {tasks.map(task => (
                    <div key={task.id} className="task-item">
                      <h4>{task.title}</h4>
                      <p>{task.description}</p>
                      <Button onClick={() => handleCompleteTask(task.id)}>
                        Complete
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default AgentApp
