import { useCallback, useEffect, useRef, useState } from 'react'

const ERROR_MESSAGES = {
  en: {
    'not-allowed':
      'Microphone access was blocked. Allow it in your browser settings, or type your question instead.',
    'service-not-allowed':
      'Microphone access was blocked. Allow it in your browser settings, or type your question instead.',
    'audio-capture': 'No microphone was found. Check that one is connected, or type your question instead.',
    network: 'The speech service could not be reached. Check your connection, or type your question instead.',
    aborted: '',
    'no-speech': 'I did not catch any speech. Please try again, or type your question.',
    'language-not-supported': 'Voice input is not available for this language in your browser. Please type your question.',
    unsupported: 'Voice input is not supported in this browser. Please type your question.',
    failed: 'Voice input stopped unexpectedly. Please try again, or type your question.',
    start: 'Voice input could not start. Please try again, or type your question.',
  },
  ta: {
    'not-allowed':
      'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. Browser settings-ல் அனுமதி கொடுங்கள் அல்லது கேள்வியை தட்டச்சு செய்யுங்கள்.',
    'service-not-allowed':
      'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. Browser settings-ல் அனுமதி கொடுங்கள் அல்லது கேள்வியை தட்டச்சு செய்யுங்கள்.',
    'audio-capture':
      'மைக்ரோஃபோன் கிடைக்கவில்லை. இணைக்கப்பட்டுள்ளதா எனப் பாருங்கள் அல்லது கேள்வியை தட்டச்சு செய்யுங்கள்.',
    network:
      'Speech service-ஐ அணுக முடியவில்லை. இணையத்தைச் சரிபார்க்கவும் அல்லது கேள்வியை தட்டச்சு செய்யவும்.',
    aborted: '',
    'no-speech': 'பேச்சு எதுவும் கேட்கவில்லை. மீண்டும் முயற்சி செய்யுங்கள் அல்லது தட்டச்சு செய்யுங்கள்.',
    'language-not-supported':
      'இந்த மொழிக்கு voice input இந்த browser-ல் இல்லை. கேள்வியை தட்டச்சு செய்யுங்கள்.',
    unsupported: 'இந்த browser-ல் voice input ஆதரிக்கப்படவில்லை. கேள்வியை தட்டச்சு செய்யுங்கள்.',
    failed: 'Voice input எதிர்பாராதவிதமாக நின்றது. மீண்டும் முயற்சி செய்யுங்கள் அல்லது தட்டச்சு செய்யுங்கள்.',
    start: 'Voice input தொடங்க முடியவில்லை. மீண்டும் முயற்சி செய்யுங்கள் அல்லது தட்டச்சு செய்யுங்கள்.',
  },
}

/**
 * Microphone dictation for the chatbot composer.
 *
 * Uses the browser SpeechRecognition API when available. The recognised text is
 * written into the composer for review and editing — it is never auto-sent.
 * All permission, unsupported-browser and silence errors surface as readable
 * messages, and the typed fallback always remains available.
 */
export default function useSpeechRecognition({ lang = 'en-IN' } = {}) {
  const Recognition =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null
  const supported = Boolean(Recognition)
  const tamil = String(lang).toLowerCase().startsWith('ta')
  const messages = ERROR_MESSAGES[tamil ? 'ta' : 'en']

  const [listening, setListening] = useState(false)
  const [error, setError] = useState('')
  const recognitionRef = useRef(null)
  const baseTextRef = useRef('')
  const finalRef = useRef('')

  const stop = useCallback(() => {
    const recognition = recognitionRef.current
    if (!recognition) return
    try {
      recognition.stop()
    } catch {
      /* already stopped */
    }
  }, [])

  const abort = useCallback(() => {
    const recognition = recognitionRef.current
    recognitionRef.current = null
    if (!recognition) return
    // Detach first so a late onend cannot write a stale transcript back into
    // the composer after the panel closes or a message is sent.
    recognition.onstart = null
    recognition.onresult = null
    recognition.onerror = null
    recognition.onend = null
    setListening(false)
    try {
      recognition.abort()
    } catch {
      /* already stopped */
    }
  }, [])

  useEffect(() => () => abort(), [abort])

  /**
   * Begin listening. `initialText` is the current composer value so dictation
   * appends to what the visitor already typed.
   */
  const start = useCallback(
    (initialText = '', onTranscript) => {
      if (!supported) {
        setError(messages.unsupported)
        return false
      }
      if (recognitionRef.current) return false

      setError('')
      baseTextRef.current = String(initialText ?? '').trim()
      finalRef.current = ''

      const recognition = new Recognition()
      recognition.lang = lang
      recognition.continuous = false
      recognition.interimResults = true
      recognition.maxAlternatives = 1

      const publish = (spoken) => {
        const combined = [baseTextRef.current, spoken]
          .filter(Boolean)
          .join(baseTextRef.current ? ' ' : '')
        onTranscript?.(combined)
      }

      recognition.onstart = () => setListening(true)

      recognition.onresult = (event) => {
        let finalText = ''
        let interim = ''
        for (let index = event.resultIndex; index < event.results.length; index += 1) {
          const result = event.results[index]
          const chunk = result[0]?.transcript || ''
          if (result.isFinal) finalText += chunk
          else interim += chunk
        }
        if (finalText) finalRef.current = `${finalRef.current} ${finalText}`.trim()
        publish(`${finalRef.current} ${interim}`.trim())
      }

      recognition.onerror = (event) => {
        const message = messages[event?.error]
        setListening(false)
        if (message === undefined) {
          setError(messages.failed)
        } else if (message) {
          setError(message)
        }
      }

      recognition.onend = () => {
        setListening(false)
        recognitionRef.current = null
        publish(finalRef.current)
      }

      recognitionRef.current = recognition
      // Show the listening indicator straight away — the browser may spend a
      // moment on the permission prompt before onstart fires. Errors clear it.
      setListening(true)
      try {
        recognition.start()
        return true
      } catch {
        recognitionRef.current = null
        setListening(false)
        setError(messages.start)
        return false
      }
    },
    [Recognition, lang, messages, supported],
  )

  return {
    supported,
    listening,
    error,
    start,
    stop,
    abort,
    clearError: () => setError(''),
  }
}
