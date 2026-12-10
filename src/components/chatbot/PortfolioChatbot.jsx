import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUp,
  Loader2,
  MessageCircle,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react'
import { createChatbotSession } from '../../lib/chatbotEngine.js'
import { getSuggestedQuestions, getWelcomeMessage } from '../../data/chatbotKnowledge.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import useSpeechController from '../../hooks/useSpeechController.js'
import useSpeechRecognition from '../../hooks/useSpeechRecognition.js'
import '../../styles/chatbot.css'

const AVATAR = `${import.meta.env.BASE_URL}images/profile.png`

let messageId = 0
const nextId = () => {
  messageId += 1
  return `chat-${messageId}`
}

const createWelcome = (lang = 'en') => ({
  id: nextId(),
  role: 'assistant',
  text: getWelcomeMessage(lang),
  lang,
  suggestions: getSuggestedQuestions(lang),
})

const toSpeechLang = (lang) => (lang === 'ta' ? 'ta-IN' : 'en-IN')

/** Per-answer playback controls. Only one answer can speak at a time. */
function AnswerControls({ message, speech }) {
  const status = speech.getStatus(message.id)
  const lang = toSpeechLang(message.lang)
  const primary =
    status === 'speaking'
      ? { label: 'Pause', icon: Pause, action: () => speech.pause(message.id) }
      : status === 'paused'
        ? { label: 'Resume', icon: Play, action: () => speech.resume(message.id) }
        : {
            label: status === 'ended' ? 'Replay' : 'Read Aloud',
            icon: Play,
            action: () => speech.play(message.id, message.text, lang),
          }
  const PrimaryIcon = primary.icon
  const active = status === 'speaking' || status === 'paused'

  return (
    <div className="chatbot-answer-controls">
      <button
        type="button"
        className="chatbot-answer-btn is-primary"
        onClick={primary.action}
        disabled={!speech.supported}
        aria-label={`${primary.label} — this answer`}
        title={speech.supported ? primary.label : 'Voice playback is not supported in this browser'}
      >
        <PrimaryIcon size={12} fill="currentColor" />
        {primary.label}
      </button>

      {active && (
        <button
          type="button"
          className="chatbot-answer-btn is-stop"
          onClick={() => speech.stop(message.id)}
          aria-label="Stop this answer's audio"
          title="Stop"
        >
          <Square size={10} fill="currentColor" />
          Stop
        </button>
      )}

      {status === 'speaking' && (
        <span className="chatbot-speaking mono" aria-label="This answer is being spoken">
          <span className="chatbot-speaking-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          SPEAKING
        </span>
      )}

      {status === 'paused' && <span className="chatbot-speaking is-paused mono">PAUSED</span>}

      {!speech.supported && <span className="chatbot-voice-note mono">VOICE UNAVAILABLE</span>}
    </div>
  )
}

export default function PortfolioChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(() => [createWelcome()])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [lang, setLang] = useState('en')

  const panelRef = useRef(null)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const timerRef = useRef(null)
  const sessionRef = useRef(null)
  if (!sessionRef.current) sessionRef.current = createChatbotSession()

  const reduced = useReducedMotion()
  const speech = useSpeechController({ rate: 0.96, pitch: 1.05, volume: 0.92 })
  const mic = useSpeechRecognition({ lang: toSpeechLang(lang) })

  const lastMessage = messages[messages.length - 1]
  const suggestions =
    !typing && lastMessage?.role === 'assistant' && lastMessage.suggestions?.length
      ? lastMessage.suggestions
      : []

  const tamil = lang === 'ta'
  const tamilVoiceMissing = tamil && speech.supported && !speech.hasVoiceFor('ta')

  useEffect(() => {
    if (!open) {
      speech.stopAll()
      mic.abort()
    }
    return undefined
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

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

    const requestLang = lang
    speech.stopAll()
    mic.abort()
    mic.clearError()
    setMessages((current) => [...current, { id: nextId(), role: 'user', text, lang: requestLang }])
    setInput('')
    setTyping(true)

    timerRef.current = window.setTimeout(
      () => {
        let result
        try {
          result = sessionRef.current.reply(text, { lang: requestLang })
        } catch (error) {
          console.error('Portfolio chatbot failed to answer:', error)
          result = {
            text:
              requestLang === 'ta'
                ? 'மன்னிக்கவும் — தகவலைப் பார்க்கும்போது சிறு பிழை ஏற்பட்டது. மீண்டும் முயற்சி செய்யுங்கள்.'
                : 'Sorry — I hit a small error while looking that up. Please try again.',
            suggestions: [],
          }
        }

        const reply = typeof result === 'string' ? { text: result } : result || {}
        setMessages((current) => [
          ...current,
          {
            id: nextId(),
            role: 'assistant',
            text: reply.text || '',
            lang: requestLang,
            suggestions: reply.suggestions || [],
          },
        ])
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

  const changeLanguage = (next) => {
    const value = next === 'ta' ? 'ta' : 'en'
    if (value === lang) return
    speech.stopAll()
    mic.abort()
    mic.clearError()
    sessionRef.current.setLanguage(value)
    setLang(value)
    setMessages((current) => {
      // Only the untouched welcome screen switches language in place; answers
      // that are already on screen stay exactly as they were written.
      if (current.length === 1 && current[0].role === 'assistant') {
        return [createWelcome(value)]
      }
      return current
    })
  }

  const toggleMic = () => {
    if (mic.listening) {
      mic.stop()
      return
    }
    mic.start(input, (transcript) => {
      setInput(transcript)
    })
  }

  const resetChat = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    speech.stopAll()
    mic.abort()
    mic.clearError()
    sessionRef.current = createChatbotSession()
    sessionRef.current.setLanguage(lang)
    setTyping(false)
    setInput('')
    setMessages([createWelcome(lang)])
    window.setTimeout(() => inputRef.current?.focus(), 60)
  }

  const closePanel = () => {
    speech.stopAll()
    mic.abort()
    setOpen(false)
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
            aria-label="Priyanka AI – Personal Portfolio Assistant"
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
                <strong>Priyanka AI</strong>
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
                  onClick={closePanel}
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
                  <div className="chatbot-msg-body">
                    <div className="chatbot-bubble">
                      <p>{message.text}</p>
                    </div>
                    {message.role === 'assistant' && message.text && (
                      <AnswerControls message={message} speech={speech} />
                    )}
                  </div>
                </motion.div>
              ))}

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

              {suggestions.length > 0 && (
                <motion.div
                  className="chatbot-suggestions"
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.35 }}
                >
                  <span className="chatbot-suggestions-label mono">
                    <Sparkles size={11} /> {tamil ? 'பரிந்துரைக்கப்பட்ட கேள்விகள்' : 'SUGGESTED QUESTIONS'}
                  </span>
                  <div className="chatbot-chips">
                    {suggestions.map((question) => (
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
            </div>

            <div className="chatbot-compose">
              <div className="chatbot-lang">
                <label htmlFor="portfolio-chatbot-language" className="mono">
                  LANGUAGE
                </label>
                <select
                  id="portfolio-chatbot-language"
                  value={lang}
                  onChange={(event) => changeLanguage(event.target.value)}
                  disabled={mic.listening}
                  aria-label="Reply language"
                >
                  <option value="en">English</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                </select>
                <span className="chatbot-lang-hint mono">
                  {tamil ? 'REPLIES & VOICE IN TAMIL' : 'REPLIES & VOICE IN ENGLISH'}
                </span>
              </div>

              {tamilVoiceMissing && (
                <p className="chatbot-voice-warning mono" role="note">
                  தமிழ் குரல் இல்லை — Read Aloud default voice-ஐ பயன்படுத்தலாம்.
                </p>
              )}

              {(mic.listening || mic.error) && (
                <div
                  className={`chatbot-mic-status${mic.error ? ' is-error' : ''}`}
                  role="status"
                  aria-live="polite"
                >
                  {mic.error ? (
                    <>
                      <MicOff size={12} />
                      <span>{mic.error}</span>
                      <button type="button" onClick={mic.clearError} aria-label="Dismiss microphone message">
                        <X size={11} />
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="chatbot-mic-pulse" aria-hidden="true" />
                      <span>
                        {tamil
                          ? 'கேட்கிறது… கேள்வியைச் சொல்லுங்கள், பின்னர் text-ஐ சரிபார்த்து அனுப்புங்கள்.'
                          : 'Listening… speak your question, then review the text before sending.'}
                      </span>
                      <button type="button" onClick={mic.stop} className="chatbot-mic-done">
                        {tamil ? 'முடிந்தது' : 'Done'}
                      </button>
                    </>
                  )}
                </div>
              )}

              {mic.listening && !input.trim() && (
                <div className="chatbot-mic-hint mono">
                  {tamil ? 'MICROPHONE செயலில் — TEXT இங்கே தோன்றும்' : 'MICROPHONE ACTIVE — TEXT APPEARS HERE'}
                </div>
              )}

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
                  placeholder={
                    mic.listening
                      ? tamil
                        ? 'கேட்கிறது… கேள்வியைச் சொல்லுங்கள்'
                        : 'Listening… speak your question'
                      : tamil
                        ? 'பிரியங்காவின் profile பற்றி கேளுங்கள்…'
                        : "Ask about Priyanka's profile…"
                  }
                  autoComplete="off"
                  maxLength={500}
                  readOnly={mic.listening}
                  disabled={typing}
                />
                <button
                  type="button"
                  className={`chatbot-mic${mic.listening ? ' is-listening' : ''}${mic.supported ? '' : ' is-unsupported'}`}
                  onClick={toggleMic}
                  aria-pressed={mic.listening}
                  aria-label={
                    mic.listening
                      ? 'Stop microphone and keep the recognised text'
                      : 'Ask your question using the microphone'
                  }
                  title={
                    mic.supported
                      ? mic.listening
                        ? 'Stop listening'
                        : 'Speak your question'
                      : 'Voice input is not supported in this browser — typing still works'
                  }
                >
                  {mic.listening ? <Loader2 size={16} className="chatbot-mic-spin" /> : <Mic size={16} />}
                </button>
                <button
                  type="submit"
                  className="chatbot-send"
                  disabled={!input.trim() || typing || mic.listening}
                  aria-label="Send message"
                >
                  <ArrowUp size={17} />
                </button>
              </form>
            </div>

            <div className="chatbot-foot mono">
              <span>
                <Volume2 size={10} /> TAP READ ALOUD ON ANY ANSWER
              </span>
              <span>TYPE OR SPEAK · NO AUTOPLAY</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className={`chatbot-fab${open ? ' is-open' : ''}`}
        onClick={() => (open ? closePanel() : setOpen(true))}
        aria-label={open ? 'Close Priyanka AI – Personal Portfolio Assistant' : 'Open Priyanka AI – Personal Portfolio Assistant'}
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
