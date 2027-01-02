
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="logo">N</div>
          <div className="brand-info">
            <h1>NETRA</h1>
            <p>ROBOT MISSION CONTROL</p>
          </div>
        </div>

        <nav className="nav">
          <a href="#dashboard">Dashboard</a>
          <a href="#fleet">Fleet</a>
          <a href="#telemetry">Telemetry</a>
          <a href="#alerts">Alerts</a>
        </nav>

        <div className="header-right">
          <span className="online">
            <span className="dot"></span>
            SYSTEM ONLINE
          </span>

          <span className="clock">
            {time.toLocaleTimeString("en-US")}
          </span>

          <button className="dispatch">
            + Dispatch Mission
          </button>
        </div>
      </header>

      <main className="dashboard" id="dashboard">
        <div className="stat-card">
          <h3>ROVERS ONLINE</h3>
          <h2>6 / 6</h2>
          <p>Active rover units</p>
        </div>

        <div className="stat-card">
          <h3>AVERAGE BATTERY</h3>
          <h2>64.71 %</h2>
          <p>Fleet battery level</p>
        </div>

        <div className="stat-card">
          <h3>OPEN ALERTS</h3>
          <h2>0</h2>
          <p>Requires attention</p>
        </div>

        <div className="stat-card">
          <h3>DISTANCE TODAY</h3>
          <h2>13.6 km</h2>
          <p>Total simulated distance</p>
        </div>
      </main>
    </div>
  );
}

export default App;
