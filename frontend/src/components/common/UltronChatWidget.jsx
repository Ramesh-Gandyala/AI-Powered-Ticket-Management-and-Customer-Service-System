
import { useState } from 'react'
import { Bot, X, Minus, Send, LoaderCircle } from 'lucide-react'
import { apiRequest } from '../../services/api/api'

function UltronChatWidget({ isOpen, onClose }) {
  const [isMinimized, setIsMinimized] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hello! I'm ULTRON, your AI support assistant. How can I help you today?",
    },
  ])

  const handleSendMessage = async (event) => {
    event.preventDefault()

    const trimmedMessage = message.trim()

    if (!trimmedMessage || loading) return

    setMessages((previous) => [
      ...previous,
      { role: 'user', text: trimmedMessage },
    ])

    setMessage('')
    setLoading(true)

    try {
      const response = await apiRequest(
        '/ai/chat/',
        {
          method: 'POST',
          body: JSON.stringify({ message: trimmedMessage }),
        }
      )

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: response.response,
        },
      ])
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: error.message || 'ULTRON is temporarily unavailable. Please try again.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  // Minimized floating button
  if (isMinimized) {
    return (
      <button
        type="button"
        onClick={() => setIsMinimized(false)}
        className="fixed bottom-5 right-5 z-[100] flex items-center gap-3 rounded-full border border-[#D4AF5A]/50 bg-[#15171D] px-5 py-3 text-[#E8CC83] shadow-[0_8px_35px_rgba(0,0,0,0.5)] transition-all hover:border-[#E8CC83] hover:bg-[#202127]"
      >
        <Bot size={22} />
        <span className="text-sm font-semibold">ULTRON AI</span>
      </button>
    )
  }

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex h-[min(600px,calc(100dvh-40px))] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-[#D4AF5A]/40 bg-[#101116] shadow-[0_15px_60px_rgba(0,0,0,0.65)]">

      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-[#30333C] bg-[#181A20] px-4 py-4">

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF5A]/40 bg-[#D4AF5A]/10">
            <Bot size={23} className="text-[#E8CC83]" />
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wide text-[#E8CC83]">
              ULTRON AI
            </h3>

            <p className="text-[11px] text-[#75C995]">
              Online · Ready to help
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsMinimized(true)}
            aria-label="Minimize chat"
            className="rounded-lg p-2 text-[#B8BAC3] transition hover:bg-[#30333C] hover:text-white"
          >
            <Minus size={18} />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="rounded-lg p-2 text-[#B8BAC3] transition hover:bg-red-500/10 hover:text-red-400"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">

        <div className="mb-3 text-center text-[10px] tracking-wider text-[#777C88]">
          ULTRON AI SUPPORT
        </div>

        {messages.map((item, index) => (
          <div
            key={index}
            className={`flex ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                item.role === 'user'
                  ? 'rounded-br-sm bg-[#8A713C] text-white'
                  : 'rounded-bl-sm border border-[#30333C] bg-[#202127] text-[#E0E3E8]'
              }`}
            >
              {item.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-[#B8BAC3]">
            <LoaderCircle size={16} className="animate-spin text-[#D4AF5A]" />
            ULTRON is thinking...
          </div>
        )}
      </div>

      {/* Message Input */}
      <form
        onSubmit={handleSendMessage}
        className="border-t border-[#30333C] bg-[#181A20] p-3"
      >
        <div className="flex items-center gap-2 rounded-xl border border-[#454750] bg-[#0D0E12] px-3 py-2 focus-within:border-[#D4AF5A]/70">

          <input
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={2000}
            placeholder="Ask ULTRON anything..."
            disabled={loading}
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-[#777C88] disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={!message.trim() || loading}
            aria-label="Send message"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-[#D4AF5A] to-[#A88743] text-[#111111] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Send size={17} />
            )}
          </button>
        </div>

        <p className="mt-2 text-center text-[10px] text-[#777C88]">
          Please don't share passwords or sensitive personal information.
        </p>
      </form>
    </div>
  )
}

export default UltronChatWidget
