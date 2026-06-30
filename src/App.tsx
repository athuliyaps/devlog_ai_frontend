import { useState } from 'react'
import './index'
import ChatPanel from './components/ChatPanel'
import IngestPanel from './components/IngestPanel'

export default function App() {
  const [repoName, setRepoName] = useState('')
  const [ingested, setIngested] = useState(false)

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      background: '#0d0d0d'
    }}>
      <div style={{
        width: '340px',
        borderRight: '1px solid #222',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 600, color: '#fff' }}>DevLog AI</h1>
          <p style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>Chat with your commit history</p>
        </div>
        <IngestPanel
          onIngested={(name) => {
            setRepoName(name)
            setIngested(true)
          }}
        />
        {ingested && (
          <div style={{
            background: '#0f2a1a',
            border: '1px solid #1a5c34',
            borderRadius: '8px',
            padding: '12px',
            fontSize: '13px',
            color: '#4ade80'
          }}>
            ✓ Ready to chat about<br />
            <span style={{ fontWeight: 600 }}>{repoName}</span>
          </div>
        )}
      </div>

      <div style={{ flex: 1 }}>
        {ingested ? (
          <ChatPanel repoName={repoName} />
        ) : (
          <div style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '12px',
            color: '#444'
          }}>
            <div style={{ fontSize: '48px' }}>⬅</div>
            <p style={{ fontSize: '15px' }}>Ingest a GitHub repo to start chatting</p>
          </div>
        )}
      </div>
    </div>
  )
}