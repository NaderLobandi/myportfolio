'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import ReactMarkdown from 'react-markdown'
import { track } from '@vercel/analytics'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const AVATAR_SRC = '/ChatbotLogo.png'

export default function ChatAssistant() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 120)
      return () => clearTimeout(t)
    }
  }, [open])

  // The backdrop makes the chat modal-like, so Escape should dismiss it too.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Expanded mode starts at sm (640px): below that the compact panel already
  // fills the screen, so the toggle is hidden and every expanded class is
  // sm-prefixed. Phones keep the compact panel regardless of state.
  const textSize = expanded ? 'text-sm sm:text-base' : 'text-sm'
  const panelSize = expanded
    ? 'bottom-24 right-6 w-[350px] h-[500px] sm:bottom-auto sm:right-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-[min(760px,calc(100vw-3rem))] sm:h-[min(80dvh,780px)]'
    : 'bottom-24 right-6 w-[350px] h-[500px]'

  async function sendMessage() {
    const trimmed = input.trim()
    if (!trimmed || loading) return

    track('chat_message', { query: trimmed })

    const userMsg: Message = { role: 'user', content: trimmed }
    const nextMessages = [...messages, userMsg]

    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: messages }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error ?? 'Request failed')
      }

      setMessages([...nextMessages, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value.slice(0, 500))
    e.target.style.height = 'auto'
    e.target.style.height = `${Math.min(e.target.scrollHeight, 112)}px`
  }

  return (
    <>
      {/* Backdrop: blurs and dims the whole page (navbar included) while the
          chat is open. Same z-index as the button and panel, but earlier in
          the DOM, so they stay sharp on top of it. Click or tap closes. */}
      {open && (
        <div
          className="lightbox-in fixed inset-0 z-50 bg-surface/30 backdrop-blur-md"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Toggle button */}
      <button
        onClick={() => {
          setOpen((v) => {
            if (!v) {
              track('chat_open')
              fetch('/api/analytics', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ event: 'chat_open' }),
              }).catch(() => {})
            }
            return !v
          })
        }}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full overflow-hidden shadow-xl ring-2 ring-accent/50 hover:ring-accent hover:scale-105 transition-all duration-200"
      >
        <Image
          src={AVATAR_SRC}
          alt="Chat with Nader"
          width={56}
          height={56}
          className="w-full h-full object-cover"
        />
      </button>

      {/* Chat panel */}
      {open && (
        <div
          ref={panelRef}
          className={`fixed z-50 flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-edge bg-card max-w-[calc(100vw-3rem)] max-h-[calc(100dvh-7.5rem)] ${panelSize}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#efefef] dark:bg-[#181818] border-b border-edge flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-accent/50 flex-shrink-0">
                <Image
                  src={AVATAR_SRC}
                  alt="Nader"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className={`text-fg font-semibold leading-tight ${textSize}`}>
                  Nader&apos;s Digital Twin <span className="text-accent text-[10px] font-mono">AI</span>
                </p>
                <p className="text-fg-subtle text-[10px]">Ask about Nader</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {/* From 640px up: a bigger, centered window with larger text */}
              <button
                onClick={() => setExpanded((v) => !v)}
                aria-label={expanded ? 'Shrink chat' : 'Expand chat'}
                aria-pressed={expanded}
                title={expanded ? 'Shrink' : 'Expand'}
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-subtle hover:text-fg hover:bg-overlay transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {expanded ? (
                    <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" />
                  ) : (
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  )}
                </svg>
              </button>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-subtle hover:text-fg hover:bg-overlay transition-colors text-xl leading-none"
              >
                ×
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth">
            {messages.length === 0 && (
              <p className={`text-fg-subtle text-center mt-10 leading-relaxed ${textSize}`}>
                Ask about Nader&apos;s research,<br />experience, or projects.
              </p>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] leading-relaxed px-3.5 py-2.5 rounded-2xl ${textSize} ${
                    msg.role === 'user'
                      ? 'bg-accent text-white rounded-tr-sm'
                      : 'bg-[#ebebeb] dark:bg-[#1e1e1e] text-fg-muted rounded-tl-sm'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => <p className="mb-1 last:mb-0">{children}</p>,
                        strong: ({ children }) => <strong className="font-semibold text-fg">{children}</strong>,
                        em: ({ children }) => <em className="italic">{children}</em>,
                        ul: ({ children }) => <ul className="list-disc list-inside space-y-0.5 mt-1">{children}</ul>,
                        ol: ({ children }) => <ol className="list-decimal list-inside space-y-0.5 mt-1">{children}</ol>,
                        li: ({ children }) => <li>{children}</li>,
                        code: ({ children }) => <code className="bg-black/10 dark:bg-black/30 rounded px-1 py-0.5 text-xs font-mono text-accent">{children}</code>,
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#ebebeb] dark:bg-[#1e1e1e] rounded-2xl rounded-tl-sm px-4 py-3.5 flex gap-1 items-center">
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      className="w-1.5 h-1.5 rounded-full bg-fg-subtle animate-bounce"
                      style={{ animationDelay: `${delay}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Inline error */}
            {error && (
              <p className="text-red-400/80 text-xs text-center px-3 py-1 bg-red-500/10 rounded-lg">
                {error}
              </p>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="flex-shrink-0 border-t border-edge bg-[#efefef] dark:bg-[#181818] px-3 py-3">
            <div className="flex items-end gap-2">
              <div className="relative flex-1">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={handleInput}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a message…"
                  rows={1}
                  disabled={loading}
                  className={`w-full resize-none bg-surface text-fg placeholder-fg-faint rounded-xl px-3.5 pt-2.5 pb-6 border border-edge outline-none focus:border-accent/40 transition-colors disabled:opacity-50 overflow-hidden ${textSize}`}
                />
                <span
                  className={`absolute bottom-2 right-3 text-[10px] pointer-events-none transition-colors ${
                    input.length > 450 ? 'text-accent' : 'text-fg-faint'
                  }`}
                >
                  {input.length}/500
                </span>
              </div>

              {/* Send button */}
              <button
                onClick={sendMessage}
                disabled={loading || input.trim().length === 0}
                aria-label="Send message"
                className="flex-shrink-0 w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center hover:bg-accent-hi active:scale-95 disabled:opacity-25 disabled:cursor-not-allowed transition-all duration-150"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
