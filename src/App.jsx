
import './App.css'

function App() {
  const stats = [
    {
      title: 'ROVERS ONLINE',
      value: '6 / 6',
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
      <section className="stats-grid">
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
