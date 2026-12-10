import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { pickFemaleVoice, pickVoiceForLanguage, languageFamily } from './useSpeech.js'

/**
 * Per-answer Web Speech controller for the portfolio chatbot.
 *
 * Each assistant answer can be played independently, but only one utterance is
 * ever active. Starting an answer stops whatever was playing first, and every
 * control is scoped to its own answer id so one message's buttons can never
 * drive another message's audio.
 *
 * States per answer: idle -> speaking <-> paused -> ended
 * Never autoplays.
 */
export default function useSpeechController(options = {}) {
  const { rate = 0.96, pitch = 1.05, volume = 0.92 } = options

  const [supported, setSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
  )
  const [voices, setVoices] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [status, setStatus] = useState('idle')
  const [finishedIds, setFinishedIds] = useState(() => new Set())

  const utteranceRef = useRef(null)
  const activeIdRef = useRef(null)
  const statusRef = useRef('idle')

  const setActiveStatus = useCallback((id, next) => {
    activeIdRef.current = id
    statusRef.current = next
    setActiveId(id)
    setStatus(next)
  }, [])

  const detach = useCallback((utterance) => {
    if (!utterance) return
    utterance.onstart = null
    utterance.onend = null
    utterance.onerror = null
  }, [])

  const cancelCurrent = useCallback(() => {
    const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
    const current = utteranceRef.current
    detach(current)
    utteranceRef.current = null
    if (synth) {
      synth.cancel()
      // Chrome can keep a cancelled queue paused; make sure the next speak works.
      if (synth.paused) synth.resume()
    }
  }, [detach])

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false)
      return undefined
    }

    let cancelled = false
    const synth = window.speechSynthesis

    const refresh = () => {
      const list = synth.getVoices()
      if (!cancelled && list.length) setVoices(list)
    }

    refresh()
    synth.addEventListener?.('voiceschanged', refresh)
    const timers = [250, 750, 1600, 2600].map((delay) => window.setTimeout(refresh, delay))

    return () => {
      cancelled = true
      synth.removeEventListener?.('voiceschanged', refresh)
      timers.forEach((timer) => window.clearTimeout(timer))
      detach(utteranceRef.current)
      utteranceRef.current = null
      synth.cancel()
      activeIdRef.current = null
      statusRef.current = 'idle'
    }
  }, [detach])

  const selectedVoice = useMemo(() => pickFemaleVoice(voices), [voices])

  const speak = useCallback(
    (id, text, { restart = false, lang = 'en-IN' } = {}) => {
      if (!supported || typeof window === 'undefined' || !('speechSynthesis' in window)) return
      const value = String(text ?? '').trim()
      if (!id || !value) return

      const synth = window.speechSynthesis

      // Ignore a repeated Play on the answer that is already speaking/resuming.
      if (!restart && activeIdRef.current === id && (statusRef.current === 'speaking' || statusRef.current === 'paused')) {
        return
      }

      cancelCurrent()

      // Re-read the voice list at click time; Chrome fills it in asynchronously.
      // Match the language the answer was written in so Tamil answers use a
      // Tamil voice when the browser provides one.
      const voice =
        pickVoiceForLanguage(synth.getVoices(), lang) ||
        pickVoiceForLanguage(voices, lang) ||
        (String(lang).toLowerCase().startsWith('en') ? selectedVoice : null)
      const utterance = new SpeechSynthesisUtterance(value)
      if (voice) {
        utterance.voice = voice
        utterance.lang = voice.lang
      } else {
        utterance.lang = lang || 'en-IN'
      }
      utterance.rate = rate
      utterance.pitch = pitch
      utterance.volume = volume

      utterance.onstart = () => {
        if (utteranceRef.current !== utterance) return
        setActiveStatus(id, 'speaking')
        setFinishedIds((current) => {
          if (!current.has(id)) return current
          const next = new Set(current)
          next.delete(id)
          return next
        })
      }

      utterance.onend = () => {
        if (utteranceRef.current !== utterance) return
        // Some engines fire end() as a side effect of pause(); keep paused.
        if (synth.paused) {
          setActiveStatus(id, 'paused')
          return
        }
        utteranceRef.current = null
        activeIdRef.current = null
        statusRef.current = 'idle'
        setActiveId(null)
        setStatus('idle')
        setFinishedIds((current) => {
          const next = new Set(current)
          next.add(id)
          return next
        })
      }

      utterance.onerror = (event) => {
        if (utteranceRef.current !== utterance) return
        if (event?.error === 'interrupted' || event?.error === 'canceled') {
          // Someone outside this controller cancelled speech (for example the
          // portfolio voice-introduction control). Reset cleanly so this answer
          // never stays stuck on a stale "speaking" state.
          utteranceRef.current = null
          activeIdRef.current = null
          statusRef.current = 'idle'
          setActiveId(null)
          setStatus('idle')
          return
        }
        if (synth.paused) {
          setActiveStatus(id, 'paused')
          return
        }
        utteranceRef.current = null
        activeIdRef.current = null
        statusRef.current = 'idle'
        setActiveId(null)
        setStatus('idle')
      }

      utteranceRef.current = utterance
      setActiveStatus(id, 'speaking')
      setFinishedIds((current) => {
        if (!current.has(id)) return current
        const next = new Set(current)
        next.delete(id)
        return next
      })
      synth.speak(utterance)
    },
    [cancelCurrent, pitch, rate, selectedVoice, setActiveStatus, supported, voices, volume],
  )

  const play = useCallback(
    (id, text, lang = 'en-IN') => speak(id, text, { restart: false, lang }),
    [speak],
  )
  const replay = useCallback(
    (id, text, lang = 'en-IN') => speak(id, text, { restart: true, lang }),
    [speak],
  )

  const pause = useCallback(
    (id) => {
      if (!supported || activeIdRef.current !== id || statusRef.current !== 'speaking') return
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
      window.speechSynthesis.pause()
      setActiveStatus(id, 'paused')
    },
    [setActiveStatus, supported],
  )

  const resume = useCallback(
    (id) => {
      if (!supported || activeIdRef.current !== id || statusRef.current !== 'paused') return
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
      window.speechSynthesis.resume()
      setActiveStatus(id, 'speaking')
    },
    [setActiveStatus, supported],
  )

  const stop = useCallback(
    (id) => {
      if (!supported) return
      if (id && activeIdRef.current !== id) return
      cancelCurrent()
      activeIdRef.current = null
      statusRef.current = 'idle'
      setActiveId(null)
      setStatus('idle')
    },
    [cancelCurrent, supported],
  )

  const stopAll = useCallback(() => stop(), [stop])

  const getStatus = useCallback(
    (id) => {
      if (activeId === id) return status === 'idle' ? 'idle' : status
      if (finishedIds.has(id)) return 'ended'
      return 'idle'
    },
    [activeId, finishedIds, status],
  )

  // Whether the device exposes any voice for a language family. Used to warn
  // when Tamil Read Aloud can only fall back to a default voice.
  const hasVoiceFor = useCallback(
    (lang) => {
      const family = languageFamily(lang)
      const list =
        typeof window !== 'undefined' && 'speechSynthesis' in window
          ? window.speechSynthesis.getVoices()
          : voices
      return list.some((voice) => String(voice.lang || '').toLowerCase().startsWith(family))
    },
    [voices],
  )

  return {
    supported,
    activeId,
    status,
    play,
    pause,
    resume,
    stop,
    replay,
    stopAll,
    getStatus,
    hasVoiceFor,
    voiceName: selectedVoice?.name || null,
    voiceLang: selectedVoice?.lang || null,
  }
}
