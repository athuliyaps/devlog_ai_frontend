import { useState } from 'react'
import axios from 'axios'

const API = 'https://devlog-ai-backend.onrender.com'

interface Props {
  onIngested: (repoName: string) => void
}

export default function IngestPanel({ onIngested }: Props) {
  const [owner, setOwner] = useState('')
  const [repo, setRepo] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    background: '#1a1a1a',
    border: '1px solid #2a2a2a',
    borderRadius: '6px',
    color: '#f0f0f0',
    fontSize: '14px',
    outline: 'none'
  }

  const handleIngest = async () => {
    if (!owner.trim() || !repo.trim()) {
      setError('Please enter both owner and repo name')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await axios.post(`${API}/ingest`, {
        owner: owner.trim(),
        repo: repo.trim(),
        max_commits: 100
      })

      setSuccess(res.data.message)
      onIngested(`${owner.trim()}/${repo.trim()}`)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to ingest repository. Check the owner and repo name.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <p style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        GitHub Repository
      </p>

      <input
        style={inputStyle}
        placeholder="Owner (e.g. athuliyaps)"
        value={owner}
        onChange={e => setOwner(e.target.value)}
      />

      <input
        style={inputStyle}
        placeholder="Repo name (e.g. tulips_attire-Ecom)"
        value={repo}
        onChange={e => setRepo(e.target.value)}
      />

      <button
        onClick={handleIngest}
        disabled={loading}
        style={{
          padding: '10px',
          background: loading ? '#1a1a1a' : '#7c3aed',
          color: loading ? '#666' : '#fff',
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontWeight: 500
        }}
      >
        {loading ? 'Analyzing commits...' : 'Analyze Repository'}
      </button>

      {error && (
        <p style={{ fontSize: '13px', color: '#f87171', lineHeight: 1.4 }}>{error}</p>
      )}
      {success && (
        <p style={{ fontSize: '13px', color: '#4ade80', lineHeight: 1.4 }}>{success}</p>
      )}
    </div>
  )
}