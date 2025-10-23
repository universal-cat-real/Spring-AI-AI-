import { useState } from 'react'
import { Send } from 'lucide-react'
import { askDeepSeek } from './lib/deepseek'
import ReactMarkdown from 'react-markdown'

type Msg = { role: 'user' | 'ai'; text: string }

export default function App() {
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const send = async () => {
    if (!input.trim()) return
    const userText = input.trim()
    setInput('')
    setMsgs(prev => [...prev, { role: 'user', text: userText }])
    setLoading(true)
    const aiText = await askDeepSeek(userText)
    setLoading(false)
    setMsgs(prev => [...prev, { role: 'ai', text: aiText }])
  }

  // 青春渐变背景
  const styles: { [key: string]: React.CSSProperties } = {
    page: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #ffeaa7 0%, #fab1a0 50%, #ff7675 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    },
    card: {
      width: '100%',
      maxWidth: '42rem',
      background: 'rgba(255, 255, 255, 0.75)',
      backdropFilter: 'blur(8px)',
      borderRadius: '2rem',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
      border: '1px solid rgba(255, 255, 255, 0.4)',
      overflow: 'hidden'
    },
    header: {
      padding: '1rem 1.5rem',
      borderBottom: '1px solid rgba(255, 255, 255, 0.5)'
    },
    title: {
      fontSize: '1.75rem',
      fontWeight: 800,
      background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    sub: { fontSize: '0.875rem', color: '#4b5563' },
    chat: {
      height: '24rem',
      padding: '1rem 1.5rem',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    },
    inputWrap: {
      padding: '1rem 1.5rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.5)',
      display: 'flex',
      gap: '0.75rem'
    },
    input: {
      flex: 1,
      padding: '0.5rem 1rem',
      borderRadius: '9999px',
      border: '1px solid rgba(255, 255, 255, 0.6)',
      background: 'rgba(255, 255, 255, 0.7)',
      outline: 'none'
    },
    btn: {
      width: '2.5rem',
      height: '2.5rem',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    userBubble: {
      alignSelf: 'flex-end',
      maxWidth: '70%',
      padding: '0.75rem 1rem',
      borderRadius: '1rem 1rem 0 1rem',
      background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
      color: '#fff',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    aiBubble: {
      alignSelf: 'flex-start',
      maxWidth: '70%',
      padding: '0.75rem 1rem',
      borderRadius: '1rem 1rem 1rem 0',
      background: '#fff',
      color: '#1f2937',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>AI 助手</h1>
          <p style={styles.sub}>我们的AI助手已接入deepseek</p>
        </div>

        <div style={styles.chat}>
          {msgs.map((m, i) => (
            <div
             style={m.role === 'user' ? styles.userBubble : styles.aiBubble}
                className="markdown-body"
            >
                <ReactMarkdown>{m.text}</ReactMarkdown>
            </div>
          ))}
          {loading && (
            <div style={styles.aiBubble}>正在思考…</div>
          )}
        </div>

        <div style={styles.inputWrap}>
          <input
            style={styles.input}
            placeholder="说点什么…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
          />
          <button style={styles.btn} onClick={send}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}