"use client"

import { useEffect } from "react"
import { useGame } from "@/context/GameContext"

export function useTimer() {
  const { state, dispatch } = useGame()

  useEffect(() => {
    if (state.stage !== "playing") return

    const interval = setInterval(() => {
      dispatch({ type: "DECREMENT_TIME", payload: 1 })
    }, 1000)

    return () => clearInterval(interval)
  }, [state.stage, dispatch])

  useEffect(() => {
    if (state.timeRemaining <= 0 && state.stage === "playing") {
      dispatch({ type: "SET_STAGE", payload: "game-over" })
    }
  }, [state.timeRemaining, state.stage, dispatch])

  return {
    timeRemaining: state.timeRemaining,
    formatTime: (seconds: number) => {
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60
      return `${mins}:${secs.toString().padStart(2, "0")}`
    },
  }
}
