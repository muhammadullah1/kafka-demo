import { useState, useEffect } from 'react'

function App() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_BASE = 'http://localhost:5000'

  // Fetch messages from the backend
  const fetchMessages = async () => {
    try {
      const response = await fetch(`${API_BASE}/messages`)
      if (!response.ok) throw new Error('Failed to fetch messages')
      const data = await response.json()
      setMessages(data.messages)
    } catch (err) {
      setError('Failed to fetch messages: ' + err.message)
    }
  }

  // Send message to Kafka via backend
  const sendMessage = async (e) => {
    e.preventDefault()
    if (!message.trim()) return

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_BASE}/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ msg: message }),
      })

      if (!response.ok) throw new Error('Failed to send message')
      
      setMessage('')
      // Fetch messages after sending to see the new message
      setTimeout(fetchMessages, 500) // Small delay to allow Kafka processing
    } catch (err) {
      setError('Failed to send message: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // Auto-refresh messages every 2 seconds
  useEffect(() => {
    fetchMessages()
    const interval = setInterval(fetchMessages, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Kafka Demo App</h1>
        <p>Send messages to Kafka and see them consumed in real-time</p>
      </header>

      <main className="app-main">
        {/* Send Message Form */}
        <section className="send-section">
          <h2>Send Message</h2>
          <form onSubmit={sendMessage} className="message-form">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your message..."
              className="message-input"
              disabled={loading}
            />
            <button 
              type="submit" 
              className="send-button"
              disabled={loading || !message.trim()}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
          {error && <div className="error">{error}</div>}
        </section>

        {/* Messages Display */}
        <section className="messages-section">
          <div className="messages-header">
            <h2>Consumed Messages ({messages.length})</h2>
            <button onClick={fetchMessages} className="refresh-button">
              Refresh
            </button>
          </div>
          
          <div className="messages-container">
            {messages.length === 0 ? (
              <div className="no-messages">
                No messages yet. Send a message to see it appear here!
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className="message-item">
                  <div className="message-content">{msg.message}</div>
                  <div className="message-meta">
                    <span className="message-time">
                      {new Date(msg.timestamp).toLocaleString()}
                    </span>
                    <span className="message-topic">Topic: {msg.topic}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
