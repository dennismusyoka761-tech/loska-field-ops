import React, { useState } from 'react'
import { useStore } from '../stores/authStore'
import { Input, Button, Card, Alert } from './Shared'
import '../styles/Screens.css'

const Screens = () => {
  const [currentScreen, setCurrentScreen] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { login } = useStore()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Implement your login logic here
      await login(email, password)
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="screens-container">
      {currentScreen === 'login' && (
        <div className="login-screen">
          <Card className="login-card">
            <div className="logo-section">
              <h1>Loska Field Ops</h1>
              <p className="subtitle">Field Operations Management System</p>
            </div>

            <form onSubmit={handleLogin}>
              {error && <Alert type="error" message={error} onClose={() => setError('')} />}

              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                disabled={loading}
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                disabled={loading}
              />

              <Button 
                variant="primary" 
                disabled={loading || !email || !password}
                onClick={handleLogin}
              >
                {loading ? 'Logging in...' : 'Login'}
              </Button>
            </form>

            <div className="login-footer">
              <p>Don't have an account? <a href="#">Contact Administrator</a></p>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Screens
