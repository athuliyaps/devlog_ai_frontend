import { useState, useRef, useEffect } from 'react'
import axios from 'axios'

const API = 'https://devlog-ai-backend.onrender.com'

interface Message {
  role: 'user' | 'assistant'
  content: string
  sources?: Array<{ date: string; message: string; url: string }>
}

interface Props {
  repoName: string
}

const SUGGESTIONS = [
  'Summarize what I built in this project',
  'Generate 3 resume bullets from my commits',
  'What technologies did I work with?',
  'What was my most recent feature?'
]

export default function ChatPanel({ repoName }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (question: string) => {
    if (!question.trim() || loading) return

    const userMsg: Message = { role: 'user', content: question }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await axios.post(`${API}/chat`, {
        question,
        repo_name: repoName
      })

      const assistantMsg: Message = {
        role: 'assistant',
        content: res.data.answer,
        sources: res.data.sources
      }
      setMessages(prev => [...prev, assistantMsg])
    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Something went wrong. Make sure the backend is running on localhost:8000.'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid #222',
        fontSize: '13px',
        color: '#666'
      }}>
        Chatting about: <span style={{ color: '#a78bfa' }}>{repoName}</span>
      </div>

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        {messages.length === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
            <p style={{ fontSize: '14px', color: '#555', marginBottom: '8px' }}>Try asking:</p>
            {SUGGESTIONS.map((s, i) => (
              <button
                key={i}
                onClick={() => sendMessage(s)}
                style={{
                  textAlign: 'left',
                  padding: '12px 16px',
                  background: '#161616',
                  border: '1px solid #2a2a2a',
                  borderRadius: '8px',
                  color: '#ccc',
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i}>
            <div style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
            }}>
              <div style={{
                maxWidth: '75%',
                padding: '12px 16px',
                borderRadius: msg.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                background: msg.role === 'user' ? '#7c3aed' : '#1a1a1a',
                color: '#f0f0f0',
                fontSize: '14px',
                lineHeight: '1.6',
                whiteSpace: 'pre-wrap'
              }}>
                {msg.content}
              </div>
            </div>

            {msg.sources && msg.sources.length > 0 && (
              <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <p style={{ fontSize: '11px', color: '#444', marginLeft: '4px' }}>Sources from commits:</p>
                {msg.sources.slice(0, 3).map((src, j) => (
                  <a
                    key={j}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'block',
                      padding: '8px 12px',
                      background: '#111',
                      border: '1px solid #222',
                      borderLeft: '3px solid #7c3aed',
                      borderRadius: '4px',
                      fontSize: '12px',
                      color: '#888',
                      textDecoration: 'none'
                    }}
                  >
                    <span style={{ color: '#555' }}>{src.date} — </span>
                    {src.message.slice(0, 80)}
                    {src.message.length > 80 ? '...' : ''}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div style={{
            padding: '12px 16px',
            background: '#1a1a1a',
            borderRadius: '12px',
            fontSize: '14px',
            color: '#555',
            width: 'fit-content'
          }}>
            Searching commits...
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div style={{
        padding: '16px 24px',
        borderTop: '1px solid #222',
        display: 'flex',
        gap: '10px'
      }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
          placeholder="Ask anything about your commits..."
          style={{
            flex: 1,
            padding: '12px 16px',
            background: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '8px',
            color: '#f0f0f0',
            fontSize: '14px',
            outline: 'none'
          }}
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={loading || !input.trim()}
          style={{
            padding: '12px 20px',
            background: loading || !input.trim() ? '#1a1a1a' : '#7c3aed',
            color: loading || !input.trim() ? '#444' : '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            fontWeight: 500
          }}
        >
          Send
        </button>
      </div>
    </div>
  )
}