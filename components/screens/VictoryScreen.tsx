"use client"

import { useGame } from "@/context/GameContext"
import { useSound } from "@/hooks/useSound"
import { useEffect } from "react"

export default function VictoryScreen() {
  const { state, dispatch } = useGame()

  const victorySound = useSound("/sounds/victory.mp3", { volume: 0.8 })

  useEffect(() => {
    victorySound.play()
  }, [])

  const handleRestart = () => {
    dispatch({ type: "RESET_GAME" })
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-black grid-bg scanlines">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4 glow-green animate-pulse-glow">ESCAPED!</h1>
        <p className="text-2xl glow-cyan mb-8">You successfully saved Linh from the scam!</p>

        <div
          className="bg-black border-2 border-glow-green p-8 mb-8 max-w-md"
          style={{ boxShadow: "0 0 20px rgba(0, 255, 0, 0.5)" }}
        >
          <p className="text-lg mb-2">
            <span className="glow-pink">Player:</span> {state.playerName}
          </p>
          <p className="text-lg mb-2">
            <span className="glow-pink">Student ID:</span> {state.studentId}
          </p>
          <p className="text-lg mb-2">
            <span className="glow-pink">Final Score:</span> {state.score}
          </p>
          <p className="text-lg">
            <span className="glow-pink">Time Remaining:</span> {state.timeRemaining}s
          </p>
        </div>

        <button
          onClick={handleRestart}
          className="px-8 py-4 bg-black border-2 border-glow-green glow-green font-bold text-lg hover:bg-green-900 hover:bg-opacity-20 transition-all"
        >
          PLAY AGAIN
        </button>
      </div>
    </div>
  )
}
