import { useState, useEffect } from 'react'
import { useStore } from './stores/authStore'
import AgentApp from './components/AgentApp'
import SupervisorApp from './components/SupervisorApp'
import BranchManagerApp from './components/BranchManagerApp'
import RegionalManagerApp from './components/RegionalManagerApp'
import HODApp from './components/HODApp'
import AHODApp from './components/AHODApp'
import Screens from './components/Screens'
import './App.css'

function App() {
  const { user, isAuthenticated } = useStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize app - check for stored authentication
    const checkAuth = async () => {
      try {
        // Add your authentication check logic here
        setLoading(false)
      } catch (error) {
        console.error('Auth check failed:', error)
        setLoading(false)
      }
    }
    checkAuth()
  }, [])

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  if (!isAuthenticated) {
    return <Screens />
  }

  // Route to appropriate app based on user role
  switch (user?.role) {
    case 'agent':
      return <AgentApp />
    case 'supervisor':
      return <SupervisorApp />
    case 'branch_manager':
      return <BranchManagerApp />
    case 'regional_manager':
      return <RegionalManagerApp />
    case 'hod':
      return <HODApp />
    case 'ahod':
      return <AHODApp />
    default:
      return <Screens />
  }
}

export default App
