import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const FEMALE_HINTS =
  /\b(female|woman|aria|zira|samantha|victoria|karen|tessa|moira|fiona|veena|priya|neerja|heera|kalpana|swara|serena|kate|allison|ava|jenny|sonia|libby|natasha|clara|emily|olivia|sophie|michelle|amelie|joanna|salli|kendra|ivy|ruth|danielle|google uk english female)\b/i
const MALE_HINTS =
  /\b(male|man|david|mark|daniel|alex|fred|tom|rishi|prabhat|hemant|george|james|ryan|guy|william|liam|eric|christopher|brian|arthur|oliver|thomas)\b/i
const INDIAN_HINT = /(^en[-_]IN$)|india/i
const NATURAL_HINT = /\b(natural|neural|online|premium|enhanced)\b/i

/** Language family ("en", "ta") used to match a requested speech language. */
export function languageFamily(lang) {
  return String(lang || 'en')
    .toLowerCase()
    .slice(0, 2) || 'en'
}

/**
 * Score a browser voice for a language family. Indian voices win, then natural
 * or neural voices, then any voice in that language. Female voices are
 * preferred and male voices are pushed down so answers use a friendly voice.
 */
export function scoreVoiceFor(voice, family = 'en') {
  if (!voice?.lang) return Number.NEGATIVE_INFINITY
  if (!String(voice.lang).toLowerCase().startsWith(family)) return Number.NEGATIVE_INFINITY

  let score = 0
  if (INDIAN_HINT.test(voice.lang) || INDIAN_HINT.test(voice.name || '')) score += 120
  if (FEMALE_HINTS.test(voice.name || '')) score += 60
  if (MALE_HINTS.test(voice.name || '')) score -= 220
  if (NATURAL_HINT.test(voice.name || '')) score += 30
  if (/^en[-_]GB/i.test(voice.lang)) score += 12
  if (/^en[-_]US/i.test(voice.lang)) score += 10
  if (/^en[-_]AU/i.test(voice.lang)) score += 8
  if (voice.localService) score += 4
  if (voice.default) score += 2
  return score
}

/** Backwards-compatible score for an English voice. */
export function scoreVoice(voice) {
  return scoreVoiceFor(voice, 'en')
}

/** Pick the best available voice for a language (e.g. "en-IN", "ta-IN"). */
export function pickVoiceForLanguage(voices = [], lang = 'en-IN') {
  const family = languageFamily(lang)
  const matches = voices.filter((voice) => String(voice.lang || '').toLowerCase().startsWith(family))
  if (!matches.length) return null

  return matches.reduce(
    (best, voice) => (scoreVoiceFor(voice, family) > scoreVoiceFor(best, family) ? voice : best),
    matches[0],
  )
}

/** Pick the best available female English voice, or null when none exist. */
export function pickFemaleVoice(voices = []) {
  return pickVoiceForLanguage(voices, 'en')
}

/**
 * Small Web Speech API controller with explicit play / pause / resume / stop
 * actions. It never starts speech automatically and prefers a natural female
 * English voice, falling back gracefully when the browser exposes none.
 */
export default function useSpeech(text, options = {}) {
  const { rate = 0.97, pitch = 1.03, volume = 0.92 } = options
  const [supported, setSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
  )
  const [voices, setVoices] = useState([])
  const [status, setStatus] = useState('idle')
  const utteranceRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false)
      return undefined
    }

    const synth = window.speechSynthesis
    let cancelled = false

    const refresh = () => {
      const list = synth.getVoices()
      if (!cancelled && list.length) setVoices(list)
    }

    // Chrome populates voices asynchronously; listen and retry a few times.
    refresh()
    synth.addEventListener?.('voiceschanged', refresh)
    const timers = [250, 750, 1600, 2600].map((delay) => window.setTimeout(refresh, delay))

    return () => {
      cancelled = true
      synth.removeEventListener?.('voiceschanged', refresh)
      timers.forEach((timer) => window.clearTimeout(timer))
      if (utteranceRef.current) {
        synth.cancel()
        utteranceRef.current = null
      }
    }
  }, [])

  const selectedVoice = useMemo(() => pickFemaleVoice(voices), [voices])
  const hasFemaleVoice = Boolean(
    selectedVoice && FEMALE_HINTS.test(selectedVoice.name || '') && !MALE_HINTS.test(selectedVoice.name || ''),
  )

  const play = useCallback(() => {
    if (!supported || !text || !('speechSynthesis' in window)) return
    const synth = window.speechSynthesis

    synth.cancel()

    // Re-read voices at click time in case the list arrived after render.
    const voice = pickFemaleVoice(synth.getVoices()) || selectedVoice
    const utterance = new SpeechSynthesisUtterance(text)
    if (voice) {
      utterance.voice = voice
      utterance.lang = voice.lang
    } else {
      // No matching voice: ask for Indian English and let the browser choose.
      utterance.lang = 'en-IN'
    }
    utterance.rate = rate
    utterance.pitch = pitch
    utterance.volume = volume

    utterance.onstart = () => setStatus('speaking')
    utterance.onend = () => {
      // Chrome can report "end" shortly after pause(); keep the paused state so
      // the Resume control still works instead of silently resetting the UI.
      if (synth.paused) {
        setStatus('paused')
        return
      }
      utteranceRef.current = null
      setStatus('idle')
    }
    utterance.onerror = () => {
      if (synth.paused) {
        setStatus('paused')
        return
      }
      utteranceRef.current = null
      setStatus('idle')
    }

    utteranceRef.current = utterance
    setStatus('speaking')
    synth.speak(utterance)
  }, [pitch, rate, selectedVoice, supported, text, volume])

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

  return {
    supported,
    status,
    play,
    pause,
    resume,
    stop,
    voiceName: selectedVoice?.name || null,
    voiceLang: selectedVoice?.lang || null,
    hasFemaleVoice,
  }
}
