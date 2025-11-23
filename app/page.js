'use client'

import { useState } from 'react'

export default function Home() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      })

      const data = await response.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Erreur de connexion à l\'IA' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🤖 Application IA</h1>
        <p style={styles.subtitle}>Assistant intelligent pour répondre à vos questions</p>
      </div>

      <div style={styles.chatContainer}>
        {messages.length === 0 ? (
          <div style={styles.emptyState}>
            <p>👋 Bonjour! Posez-moi une question pour commencer.</p>
          </div>
        ) : (
          <div style={styles.messages}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{
                ...styles.message,
                ...(msg.role === 'user' ? styles.userMessage : styles.assistantMessage)
              }}>
                <strong>{msg.role === 'user' ? 'Vous' : 'IA'}:</strong>
                <p style={styles.messageText}>{msg.content}</p>
              </div>
            ))}
            {loading && (
              <div style={{ ...styles.message, ...styles.assistantMessage }}>
                <strong>IA:</strong>
                <p style={styles.messageText}>🤔 Réflexion en cours...</p>
              </div>
            )}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tapez votre message ici..."
          style={styles.input}
          disabled={loading}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          Envoyer
        </button>
      </form>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    color: 'white',
    marginBottom: '30px',
  },
  title: {
    fontSize: '2.5rem',
    margin: '0 0 10px 0',
  },
  subtitle: {
    fontSize: '1.1rem',
    opacity: 0.9,
    margin: 0,
  },
  chatContainer: {
    backgroundColor: 'white',
    borderRadius: '15px',
    width: '100%',
    maxWidth: '800px',
    height: '500px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '20px',
    overflow: 'hidden',
  },
  emptyState: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    color: '#666',
    fontSize: '1.2rem',
  },
  messages: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  message: {
    padding: '15px',
    borderRadius: '10px',
    maxWidth: '80%',
  },
  userMessage: {
    backgroundColor: '#667eea',
    color: 'white',
    alignSelf: 'flex-end',
  },
  assistantMessage: {
    backgroundColor: '#f0f0f0',
    color: '#333',
    alignSelf: 'flex-start',
  },
  messageText: {
    margin: '5px 0 0 0',
    lineHeight: '1.5',
  },
  form: {
    display: 'flex',
    gap: '10px',
    width: '100%',
    maxWidth: '800px',
  },
  input: {
    flex: 1,
    padding: '15px 20px',
    fontSize: '1rem',
    borderRadius: '25px',
    border: 'none',
    outline: 'none',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
  },
  button: {
    padding: '15px 35px',
    fontSize: '1rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: 'bold',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
  },
}
