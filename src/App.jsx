
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date())
  const [rovers, setRovers] = useState(6)

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const stats = [
    {
      title: 'ROVERS ONLINE',
      value: `${rovers} / 6`,
      description: 'Active rover units',
    },
    {
      title: 'AVERAGE BATTERY',
      value: '64.83 %',
      description: 'Fleet battery level',
    },
    {
      title: 'OPEN ALERTS',
      value: '0',
      description: 'Requires attention',
    },
    {
      title: 'DISTANCE TODAY',
      value: '13.6 km',
      description: 'Total simulated distance',
    },
  ]

  return (
    <main className="dashboard">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <div className="brand-name">
            <h2>NETRA</h2>
            <span>ROBOT MISSION CONTROL</span>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#dashboard">Dashboard</a>
          <a href="#fleet">Fleet</a>
          <a href="#telemetry">Telemetry</a>
          <a href="#alerts">Alerts</a>
        </nav>

        <div className="nav-right">
          <span className="online">
            <span className="online-dot"></span>
            SYSTEM ONLINE
          </span>

          <span className="clock">
            {time.toLocaleTimeString('en-US')}
          </span>

          <button
            className="dispatch-btn"
            onClick={() => alert('Mission dispatch requested!')}
          >
            + Dispatch Mission
          </button>
        </div>
      </header>

      <section className="stats-grid" id="dashboard">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.title}>
            <h3>{stat.title}</h3>
            <h2>{stat.value}</h2>
            <p>{stat.description}</p>
          </article>
        ))}
      </section>
    </main>
  )
}

export default App
