"use client"

import { useGame } from "@/context/GameContext"

export default function GameOverScreen() {
  const { state, dispatch } = useGame()

  const handleRestart = () => {
    dispatch({ type: "RESET_GAME" })
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-black grid-bg scanlines">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4 glow-pink animate-flicker">GAME OVER</h1>
        <p className="text-2xl glow-cyan mb-8">You were caught in the scam!</p>

        <div className="bg-black border-2 border-glow-pink p-8 mb-8 max-w-md">
          <p className="text-lg mb-2">
            <span className="glow-green">Player:</span> {state.playerName}
          </p>
          <p className="text-lg mb-2">
            <span className="glow-green">Student ID:</span> {state.studentId}
          </p>
          <p className="text-lg mb-2">
            <span className="glow-green">Final Score:</span> {state.score}
          </p>
          <p className="text-lg">
            <span className="glow-green">Level Reached:</span> {state.currentLevel}
          </p>
        </div>

        <button
          onClick={handleRestart}
          className="px-8 py-4 bg-black border-2 border-glow-cyan glow-cyan font-bold text-lg hover:bg-cyan-900 hover:bg-opacity-20 transition-all"
        >
          TRY AGAIN
        </button>
      </div>
    </div>
  )
}
