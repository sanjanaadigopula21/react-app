
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const currentTime = time.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })

  return (
    <div className="dashboard">

      <header className="navbar">

        <div className="brand">
          <div className="brand-icon">N</div>

          <div className="brand-text">
            <h1>NETRA</h1>
            <p>ROBOT MISSION CONTROL</p>
          </div>
        </div>

        <nav className="navigation">
          <a href="#dashboard">Dashboard</a>
          <a href="#fleet">Fleet</a>
          <a href="#telemetry">Telemetry</a>
          <a href="#alerts">Alerts</a>
        </nav>

        <div className="system-info">
          <div className="online-status">
            <span className="status-dot"></span>
            SYSTEM ONLINE
          </div>

          <div className="clock">{currentTime}</div>
        </div>

        <button
          className="dispatch-btn"
          onClick={() => alert('Mission dispatched successfully!')}
        >
          + Dispatch Mission
        </button>

      </header>

      <main className="main-content" id="dashboard">

        <section className="stats-grid">

          <div className="stat-card">
            <h3>ROVERS ONLINE</h3>
            <h2>6 / 6</h2>
            <p>Active rover units</p>
          </div>

          <div className="stat-card">
            <h3>AVERAGE BATTERY</h3>
            <h2>77.23 %</h2>
            <p>Fleet battery level</p>
          </div>

          <div className="stat-card">
            <h3>OPEN ALERTS</h3>
            <h2>0</h2>
            <p>Requires attention</p>
          </div>

          <div className="stat-card">
            <h3>DISTANCE TODAY</h3>
            <h2>17.7 km</h2>
            <p>Total simulated distance</p>
          </div>

        </section>

      </main>

    </div>
  )
}

export default App
