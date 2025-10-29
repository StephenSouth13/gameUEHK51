"use client"

import { useRef, useCallback } from "react"

interface UseSoundOptions {
  volume?: number
  loop?: boolean
}

export function useSound(src: string, options: UseSoundOptions = {}) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { volume = 1, loop = false } = options

  const play = useCallback(() => {
    if (typeof window === "undefined") return

    try {
      if (!audioRef.current) {
        audioRef.current = new Audio(src)
        audioRef.current.volume = Math.max(0, Math.min(1, volume))
        audioRef.current.loop = loop
      }

      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {
        // Silently handle autoplay restrictions
      })
    } catch (error) {
      // Silently handle any audio errors
    }
  }, [src, volume, loop])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [])

  const setVolume = useCallback((newVolume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, newVolume))
    }
  }, [])

  return { play, stop, setVolume }
}
