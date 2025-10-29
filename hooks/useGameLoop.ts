"use client"

import { useEffect, useRef, useState } from "react"
import { useGame } from "@/context/GameContext"

export function useGameLoop() {
  const { state } = useGame()
  const [deltaTime, setDeltaTime] = useState(0)
  const lastTimeRef = useRef(Date.now())

  useEffect(() => {
    if (state.stage !== "playing") return

    const gameLoop = () => {
      const now = Date.now()
      const delta = (now - lastTimeRef.current) / 1000
      setDeltaTime(delta)
      lastTimeRef.current = now

      requestAnimationFrame(gameLoop)
    }

    const frameId = requestAnimationFrame(gameLoop)
    return () => cancelAnimationFrame(frameId)
  }, [state.stage])

  return { deltaTime }
}
