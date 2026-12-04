import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, MessageCircle, Pause, Play, RotateCcw, Sparkles, Square, Volume2, X } from 'lucide-react'
import { getChatbotReply } from '../../lib/chatbotEngine.js'
import { suggestedQuestions, welcomeMessage } from '../../data/chatbotKnowledge.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import useSpeech from '../../hooks/useSpeech.js'
import '../../styles/chatbot.css'

const AVATAR = `${import.meta.env.BASE_URL}images/profile.png`

let messageId = 0
const nextId = () => {
  messageId += 1
  return `chat-${messageId}`
}

const createWelcome = () => ({ id: nextId(), role: 'assistant', text: welcomeMessage })

export default function PortfolioChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(() => [createWelcome()])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)

  const panelRef = useRef(null)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const timerRef = useRef(null)
  const reduced = useReducedMotion()
  const latestAssistantReply =
    [...messages].reverse().find((message) => message.role === 'assistant')?.text || ''
  const speech = useSpeech(latestAssistantReply, { rate: 0.98, pitch: 1.08, volume: 0.92 })

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const timer = window.setTimeout(() => inputRef.current?.focus(), 320)

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const node = listRef.current
    if (!node) return
    node.scrollTo({ top: node.scrollHeight, behavior: reduced ? 'auto' : 'smooth' })
  }, [open, messages, typing, reduced])

  const sendMessage = (raw) => {
    const text = String(raw ?? '').trim()
    if (!text || typing) return

    setMessages((current) => [...current, { id: nextId(), role: 'user', text }])
    setInput('')
    setTyping(true)

    timerRef.current = window.setTimeout(
      () => {
        let reply
        try {
          reply = getChatbotReply(text)
        } catch (error) {
          console.error('Portfolio chatbot failed to answer:', error)
          reply = 'Sorry — I hit a small error while looking that up. Please try again.'
        }

        setMessages((current) => [...current, { id: nextId(), role: 'assistant', text: reply }])
        setTyping(false)
        timerRef.current = null
      },
      reduced ? 120 : 620,
    )
  }

  const onSubmit = (event) => {
    event.preventDefault()
    sendMessage(input)
  }

  const onSuggestion = (question) => {
    sendMessage(question)
  }

  const resetChat = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    speech.stop()
    setTyping(false)
    setInput('')
    setMessages([createWelcome()])
    window.setTimeout(() => inputRef.current?.focus(), 60)
  }

  return (
    <div className="chatbot-root">
      <AnimatePresence>
        {open && (
          <motion.div
            id="portfolio-chatbot-panel"
            className="chatbot-panel"
            ref={panelRef}
            role="dialog"
            aria-label="Ask Priyanka AI - Personal Portfolio Assistant"
            initial={reduced ? false : { opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: reduced ? 0.12 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="chatbot-head">
              <div className="chatbot-avatar" aria-hidden="true">
                <img src={AVATAR} alt="" width="52" height="52" decoding="async" />
                <span className="chatbot-avatar-ring" />
                <span className="chatbot-online" />
              </div>

              <div className="chatbot-head-copy">
                <span className="chatbot-eyebrow mono">PERSONAL PORTFOLIO ASSISTANT</span>
                <strong>Ask Priyanka AI</strong>
                <span className="chatbot-status">
                  <i /> Online · verified profile
                </span>
              </div>

              <div className="chatbot-head-actions">
                <button
                  type="button"
                  className="chatbot-icon-btn"
                  onClick={resetChat}
                  aria-label="Start a new conversation"
                  title="New conversation"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  className="chatbot-icon-btn"
                  onClick={() => setOpen(false)}
                  aria-label="Close the assistant"
                  title="Close"
                >
                  <X size={17} />
                </button>
              </div>
            </header>

            <div className="chatbot-messages" ref={listRef} aria-live="polite" aria-relevant="additions">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`chatbot-msg is-${message.role}`}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {message.role === 'assistant' && (
                    <span className="chatbot-msg-avatar" aria-hidden="true">
                      <img src={AVATAR} alt="" width="28" height="28" decoding="async" />
                    </span>
                  )}
                  <div className="chatbot-bubble">
                    <p>{message.text}</p>
                  </div>
                </motion.div>
              ))}

              {messages.length === 1 && (
                <motion.div
                  className="chatbot-suggestions"
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.35 }}
                >
                  <span className="chatbot-suggestions-label mono">
                    <Sparkles size={11} /> SUGGESTED QUESTIONS
                  </span>
                  <div className="chatbot-chips">
                    {suggestedQuestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        className="chatbot-chip"
                        onClick={() => onSuggestion(question)}
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {typing && (
                <div className="chatbot-msg is-assistant chatbot-typing" aria-label="Assistant is typing">
                  <span className="chatbot-msg-avatar" aria-hidden="true">
                    <img src={AVATAR} alt="" width="28" height="28" decoding="async" />
                  </span>
                  <div className="chatbot-bubble">
                    <span className="chatbot-dot" />
                    <span className="chatbot-dot" />
                    <span className="chatbot-dot" />
                  </div>
                </div>
              )}
            </div>

            <div className="chatbot-voice-bar" role="group" aria-label="Read the latest assistant answer aloud">
              <span className="chatbot-voice-label mono">
                <Volume2 size={12} /> VOICE REPLY
              </span>
              <div className="chatbot-voice-actions">
                <button
                  type="button"
                  onClick={speech.play}
                  disabled={!speech.supported || !latestAssistantReply}
                  aria-label="Play the latest answer aloud"
                  title="Play latest answer"
                >
                  <Play size={12} fill="currentColor" /> Play
                </button>
                <button
                  type="button"
                  onClick={speech.pause}
                  disabled={!speech.supported || speech.status !== 'speaking'}
                  aria-label="Pause the spoken answer"
                  title="Pause spoken answer"
                >
                  <Pause size={12} fill="currentColor" /> Pause
                </button>
                <button
                  type="button"
                  onClick={speech.resume}
                  disabled={!speech.supported || speech.status !== 'paused'}
                  aria-label="Resume the spoken answer"
                  title="Resume spoken answer"
                >
                  <Play size={12} fill="currentColor" /> Resume
                </button>
                <button
                  type="button"
                  onClick={speech.stop}
                  disabled={!speech.supported || speech.status === 'idle'}
                  aria-label="Stop the spoken answer"
                  title="Stop spoken answer"
                >
                  <Square size={10} fill="currentColor" /> Stop
                </button>
              </div>
              <span className="chatbot-voice-status mono" aria-live="polite">
                {!speech.supported
                  ? 'NOT SUPPORTED'
                  : speech.status === 'speaking'
                    ? 'SPEAKING'
                    : speech.status === 'paused'
                      ? 'PAUSED'
                      : 'NO AUTOPLAY'}
              </span>
            </div>

            <form className="chatbot-form" onSubmit={onSubmit}>
              <label className="chatbot-sr-only" htmlFor="portfolio-chatbot-input">
                Ask a question about Priyanka
              </label>
              <input
                id="portfolio-chatbot-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Priyanka's profile…"
                autoComplete="off"
                maxLength={500}
                disabled={typing}
              />
              <button
                type="submit"
                className="chatbot-send"
                disabled={!input.trim() || typing}
                aria-label="Send message"
              >
                <ArrowUp size={17} />
              </button>
            </form>

            <div className="chatbot-foot mono">
              <span>
                <i /> LOCAL KNOWLEDGE BASE
              </span>
              <span>VERIFIED ANSWERS ONLY</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className={`chatbot-fab${open ? ' is-open' : ''}`}
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close Priyanka’s AI Assistant' : 'Open Priyanka’s AI Assistant'}
        aria-expanded={open}
        aria-controls="portfolio-chatbot-panel"
        whileHover={reduced ? undefined : { scale: 1.04 }}
        whileTap={reduced ? undefined : { scale: 0.97 }}
      >
        <span className="chatbot-fab-glow" aria-hidden="true" />
        <span className="chatbot-fab-icon" aria-hidden="true">
          {open ? <X size={21} /> : <MessageCircle size={21} />}
        </span>
        <span className="chatbot-fab-text">
          <span className="mono">ASK</span>
          <strong>Priyanka AI</strong>
        </span>
        <span className="chatbot-fab-badge" aria-hidden="true">
          <Sparkles size={11} />
        </span>
      </motion.button>
    </div>
  )
}
