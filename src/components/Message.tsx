type Props = {
  text: string
  sender: 'user' | 'ai'
}

export default function Message({ text, sender }: Props) {
  return (
    <div className={`p-2 rounded mb-2 ${sender === 'user' ? 'bg-blue-100 text-right' : 'bg-gray-100'}`}>
      <p>{text}</p>
    </div>
  )
}