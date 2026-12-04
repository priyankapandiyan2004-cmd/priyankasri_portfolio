import { useCallback, useEffect, useRef, useState } from 'react'

const preferredVoices = [
  'Google UK English Female',
  'Microsoft Aria Online (Natural) - English (United States)',
  'Microsoft Zira - English (United States)',
  'Samantha',
  'Google US English',
  'Moira',
  'Tessa',
  'Karen',
  'Victoria',
]

function pickVoice() {
  const voices = window.speechSynthesis?.getVoices() || []
  if (!voices.length) return null

  for (const name of preferredVoices) {
    const match = voices.find((voice) => voice.name === name)
    if (match) return match
  }

  return (
    voices.find((voice) => /female/i.test(voice.name)) ||
    voices.find((voice) => voice.lang?.startsWith('en') && !/male/i.test(voice.name)) ||
    voices.find((voice) => voice.lang?.startsWith('en')) ||
    voices[0]
  )
}

/**
 * Small Web Speech API controller with explicit play / pause / resume / stop
 * actions. It never starts speech automatically.
 */
export default function useSpeech(text, options = {}) {
  const { rate = 0.98, pitch = 1.12, volume = 0.92 } = options
  const [supported, setSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
  )
  const [status, setStatus] = useState('idle')
  const utteranceRef = useRef(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && !('speechSynthesis' in window)) {
      setSupported(false)
      return undefined
    }

    return () => {
      if (utteranceRef.current) {
        window.speechSynthesis.cancel()
        utteranceRef.current = null
      }
    }
  }, [])

  const play = useCallback(() => {
    if (!supported || !text || !('speechSynthesis' in window)) return
    const synth = window.speechSynthesis

    synth.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    const voice = pickVoice()
    if (voice) utterance.voice = voice
    utterance.rate = rate
    utterance.pitch = pitch
    utterance.volume = volume

    utterance.onstart = () => setStatus('speaking')
    utterance.onend = () => {
      // Chrome can report "end" shortly after pause(); keep the paused state so
      // the Resume control still works instead of silently resetting the UI.
      if (window.speechSynthesis.paused) {
        setStatus('paused')
        return
      }
      utteranceRef.current = null
      setStatus('idle')
    }
    utterance.onerror = () => {
      if (window.speechSynthesis.paused) {
        setStatus('paused')
        return
      }
      utteranceRef.current = null
      setStatus('idle')
    }

    utteranceRef.current = utterance
    setStatus('speaking')
    synth.speak(utterance)
  }, [pitch, rate, supported, text, volume])

  const pause = useCallback(() => {
    if (!supported || !utteranceRef.current) return
    window.speechSynthesis.pause()
    setStatus('paused')
  }, [supported])

  const resume = useCallback(() => {
    if (!supported || !utteranceRef.current) return
    window.speechSynthesis.resume()
    setStatus('speaking')
  }, [supported])

  const stop = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    utteranceRef.current = null
    setStatus('idle')
  }, [supported])

  return { supported, status, play, pause, resume, stop }
}
