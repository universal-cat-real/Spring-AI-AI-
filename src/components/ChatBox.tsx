import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { askDeepSeek } from '../lib/deepseek'
import Message from './Message'

export default function ChatBox({ userId }: { userId: string }) {
  const [messages, setMessages] = useState<any[]>([])
  const [input, setInput] = useState('')

  useEffect(() => {
    const fetchMessages = async () => {
      const { data } = await supabase
        .from('messages')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: true })
      if (data) setMessages(data)
    }
    fetchMessages()
  }, [userId])

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMsg = { user_id: userId, content: input, sender: 'user' }
    await supabase.from('messages').insert([userMsg])

    const aiResponse = await askDeepSeek(input)
    const aiMsg = { user_id: userId, content: aiResponse, sender: 'ai' }
    await supabase.from('messages').insert([aiMsg])

    setMessages([...messages, userMsg, aiMsg])
    setInput('')
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="border rounded p-4 h-96 overflow-y-auto mb-4">
        {messages.map((msg, idx) => (
          <Message key={idx} text={msg.content} sender={msg.sender} />
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className="flex-1 border rounded px-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={sendMessage}>
          发送
        </button>
      </div>
    </div>
  )
}