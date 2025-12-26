import React, { useEffect, useState } from 'react'

export default function App() {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((j) => setStatus(j.status))
      .catch(() => setStatus('offline'))
  }, [])

  return (
    <div className="app">
      <header>
        <h1>Shadowstalker</h1>
      </header>
      <main>
        <p>API status: <strong>{status}</strong></p>
      </main>
    </div>
  )
}
